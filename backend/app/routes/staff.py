from flask import Blueprint, jsonify, g
from app.utils.decorators import jwt_required, role_required
from app.database import get_db
from bson import ObjectId
import datetime

bp = Blueprint("staff", __name__)

@bp.route("/doctor/dashboard", methods=["GET"])
@jwt_required
@role_required("Clinician", "Admin")
def get_doctor_dashboard():
    db = get_db()
    # Get all patients for this doctor (or all patients if admin)
    patients = list(db.users.find({"role": "Patient"}))
    
    patient_list = []
    # Fetch all analyses instead of just latest per patient
    all_analyses = list(db.analyses.find().sort("createdAt", -1))
    
    recent_analyses = []
    pending_analyses = []
    
    current_user_id = g.current_user["id"]
    is_admin = g.current_user.get("role") == "Admin"
    
    for analysis in all_analyses:
        # Try to find the user associated with this analysis
        user_id_str = analysis.get("userId") or analysis.get("patientId") or analysis.get("patient_id")
        if not user_id_str:
            continue
            
        try:
            u = db.users.find_one({"_id": ObjectId(user_id_str)})
        except Exception:
            continue
            
        if not u:
            continue
            
        is_patient = u.get("role") == "Patient"
            
        analysis_data = {
            "id": str(analysis["_id"]),
            "patient": u["name"],
            "date": analysis.get("createdAt", datetime.datetime.utcnow()).strftime("%Y-%m-%d"),
            "time": analysis.get("createdAt", datetime.datetime.utcnow()).strftime("%I:%M %p"),
            "status": "completed" if analysis.get("status") == "reviewed" else "urgent",
            "confidence": round(analysis.get("confidence", 0)),
            "image": analysis.get("imageUrl", "X-ray"),
            "age": u.get("age", 45), # Default age if not present
            "gender": u.get("gender", "Unknown"),
            "symptoms": analysis.get("findings", "Knee pain"),
            "grade": f"KL-{analysis.get('klGrade', 0)}"
        }
        
        # 1. Pending Reviews: ONLY actual patients
        if is_patient and analysis.get("status") != "reviewed":
            pending_analyses.append(analysis_data)
            
        # 2. Recent Activity: Clinician's "my analysis" only
        is_my_analysis = False
        if is_admin:
            is_my_analysis = True
        else:
            # Did this clinician upload it?
            if str(analysis.get("userId")) == current_user_id:
                is_my_analysis = True
            # Did this clinician review it?
            elif str(analysis.get("reviewedBy")) == current_user_id:
                is_my_analysis = True
                
        if is_my_analysis:
            recent_analyses.append({
                "action": "AI Prediction Reviewed" if analysis.get("status") == "reviewed" else "New X-ray Uploaded",
                "patient": u["name"],
                "time": analysis_data["date"],
                "grade": analysis_data["grade"] if analysis.get("status") == "reviewed" else "Pending"
            })
            
    return jsonify({
        "totalPatients": len(patients),
        "pendingReviews": len(pending_analyses),
        "recentActivity": recent_analyses[:10],
        "pendingAnalyses": pending_analyses,
        "allAnalyses": [a for a in pending_analyses] + [{"id": a.get("id", "mock"), "patient": a["patient"], "date": a["time"], "grade": a["grade"], "confidence": 95, "status": "reviewed"} for a in recent_analyses if a["grade"] != "Pending"],
        "patientsList": [{"id": str(p["_id"]), "name": p["name"]} for p in patients],
        "stats": {
            "gradeDistribution": {
                "0": db.users.count_documents({"role": "Patient", "currentKlGrade": 0}),
                "1": db.users.count_documents({"role": "Patient", "currentKlGrade": 1}),
                "2": db.users.count_documents({"role": "Patient", "currentKlGrade": 2}),
                "3": db.users.count_documents({"role": "Patient", "currentKlGrade": 3}),
                "4": db.users.count_documents({"role": "Patient", "currentKlGrade": 4}),
            }
        }
    })

@bp.route("/researcher/dashboard", methods=["GET"])
@jwt_required
@role_required("Researcher", "Admin")
def get_researcher_dashboard():
    db = get_db()
    total_analyses = db.analyses.count_documents({})
    total_images = db.images.count_documents({})
    
    # Get model performance stats (mocked for now but based on real data counts)
    return jsonify({
        "totalDataPoints": total_analyses + total_images,
        "modelAccuracy": 94.5,
        "datasetDistribution": {
            "real": total_images,
            "synthetic": db.synthetic_images.count_documents({})
        },
        "recentExperiments": list(db.experiments.find().sort("createdAt", -1).limit(5))
    })
