from flask import Blueprint, jsonify, request, g
from app.utils.decorators import jwt_required
from app.database import get_db
from datetime import datetime, timedelta
from bson import ObjectId

bp = Blueprint("patient", __name__)

@bp.route("/profile", methods=["GET"])
@jwt_required
def get_profile():
    db = get_db()
    user = db.users.find_one({"_id": ObjectId(g.current_user["id"])})
    if not user:
        return jsonify({"error": "User not found"}), 404
        
    kl_grade = user.get("currentKlGrade", 0)
    
    return jsonify({
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
        "klGrade": kl_grade,
        "avatar": user.get("avatar", ""),
        "joinedAt": user.get("created_at").isoformat() if user.get("created_at") else None,
        "analysisCount": user.get("analysisCount", 0)
    })

@bp.route("/dashboard", methods=["GET"])
@jwt_required
def get_dashboard():
    db = get_db()
    user = db.users.find_one({"_id": ObjectId(g.current_user["id"])})
    
    # 1. KL Grade directly from user record
    latest_analysis = db.analyses.find_one(
        {"userId": g.current_user["id"]},
        sort=[("createdAt", -1)]
    )
    kl_grade = latest_analysis["klGrade"] if latest_analysis and "klGrade" in latest_analysis else user.get("currentKlGrade", 0)
    
    # 2. Exercise compliance (last 7 days, assuming 10 exercises per week)
    today = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    start_date = today - timedelta(days=7)
    
    completed_last_7_days = db.patient_exercises.count_documents({
        "$or": [{"patient_id": g.current_user["id"]}, {"userId": g.current_user["id"]}],
        "scheduled_date": {"$gte": start_date, "$lte": today},
        "completed": True
    })
    
    # Assuming 10 exercises per week as the target
    compliance = min(100, round((completed_last_7_days / 10) * 100))
    
    # 3. Pain trend (last 7 days dynamically calculated)
    # Base pain is determined by KL Grade: 4->100, 3->80, 2->60, 1->40, 0->0
    base_pain = kl_grade * 20 if kl_grade <= 4 else 100
    
    pain_trend = []
    for i in range(7):
        date = today - timedelta(days=6-i)
        
        # Count completed exercises up to this date in the 7-day window
        completed_up_to_date = db.patient_exercises.count_documents({
            "$or": [{"patient_id": g.current_user["id"]}, {"userId": g.current_user["id"]}],
            "scheduled_date": {"$gte": start_date, "$lte": date},
            "completed": True
        })
        
        # Each completed exercise reduces pain relatively (e.g., by 5 points)
        daily_pain = max(0, base_pain - (completed_up_to_date * 5))
        
        pain_trend.append({
            "day": date.strftime("%a"),
            "level": int(daily_pain)
        })
        
    # Calculate pain trend percentage
    pain_trend_percentage = "0%"
    if len(pain_trend) >= 2:
        first_pain = pain_trend[0]["level"]
        last_pain = pain_trend[-1]["level"]
        if first_pain > 0:
            diff = ((last_pain - first_pain) / first_pain) * 100
            # If pain is going down, it's a negative percentage, which is good.
            # We don't need a '+' sign if it's negative.
            pain_trend_percentage = f"{'+' if diff > 0 else ''}{int(diff)}%"
        elif last_pain > 0:
            pain_trend_percentage = "+100%"
        else:
            pain_trend_percentage = "0%"
        
    # 4. Recent Analyses
    recent_analyses = list(db.analyses.find(
        {"userId": g.current_user["id"]}
    ).sort("createdAt", -1).limit(3))
    
    for a in recent_analyses:
        a["id"] = str(a["_id"])
        # Handle both datetime and string dates for flexibility
        if isinstance(a.get("createdAt"), datetime):
            a["date"] = a["createdAt"].strftime("%Y-%m-%d")
        else:
            a["date"] = str(a.get("createdAt", ""))[:10]
            
        a["grade"] = f"KL-{a['klGrade']}"
        a["confidence"] = a.get("confidence", 0)
        a["image"] = "Knee X-ray"
        a["doctor"] = "System AI"
        del a["_id"]

    # 5. Today's Exercises
    scheduled = list(db.patient_exercises.find({
        "patient_id": g.current_user["id"],
        "scheduled_date": today
    }))
    
    today_exercises = []
    for s in scheduled:
        ex = db.exercises.find_one({"_id": ObjectId(s["exercise_id"])})
        if ex:
            today_exercises.append({
                "id": str(s["_id"]),
                "name": ex["displayName"],
                "duration": ex.get("duration", 10),
                "completed": s.get("completed", False),
                "time": s.get("scheduled_time", "09:00")
            })

    # 6. Streak
    streak = 0
    for i in range(30):
        date = today - timedelta(days=i)
        did_exercise = db.patient_exercises.find_one({
            "patient_id": g.current_user["id"],
            "scheduled_date": date,
            "completed": True
        })
        if did_exercise:
            streak += 1
        else:
            if i > 0: break # Break if we hit a gap (not including today if not done yet)
            
    return jsonify({
        "klGrade": kl_grade,
        "compliance": compliance,
        "streak": streak,
        "painTrend": pain_trend,
        "painTrendPercentage": pain_trend_percentage,
        "totalAnalyses": db.analyses.count_documents({"userId": g.current_user["id"]}),
        "recentAnalyses": recent_analyses,
        "exercises": today_exercises
    })

@bp.route("/plan/current", methods=["GET"])
@jwt_required
def get_current_plan():
    db = get_db()
    
    # Get user's KL grade
    latest_analysis = db.analyses.find_one(
        {"userId": g.current_user["id"]},
        sort=[("createdAt", -1)]
    )
    kl_grade = latest_analysis["klGrade"] if latest_analysis and "klGrade" in latest_analysis else 1
    
    if kl_grade == 4:
        return jsonify({
            "grade": 4,
            "title": "Surgical Guidance & Post-Op Recovery",
            "isSurgeryGuidance": True,
            "message": "Based on your KL-4 grade, standard exercises are not recommended. Please follow your surgeon's guidance.",
            "recommendations": [
                "Schedule a consultation with an orthopedic surgeon",
                "Focus on pain management and joint protection",
                "Weight management to reduce joint load",
                "Pre-operative counseling"
            ]
        })
        
    plan = db.exercise_plans.find_one({"grade": kl_grade, "isActive": True})
    if not plan:
        # Fallback to a default plan if none exists for the grade
        plan = db.exercise_plans.find_one({"isActive": True})
        
    if plan:
        plan["id"] = str(plan["_id"])
        del plan["_id"]
        return jsonify(plan)
        
    return jsonify({"error": "No active plan found for your grade"}), 404

@bp.route("/progress/pain", methods=["GET"])
@jwt_required
def get_pain_progress():
    db = get_db()
    logs = list(db.pain_logs.find({"patient_id": g.current_user["id"]}).sort("date", 1))
    results = []
    for log in logs:
        results.append({
            "date": log["date"].isoformat(),
            "level": log["pain_level"],
            "notes": log.get("notes", "")
        })
    return jsonify(results)

@bp.route("/badges", methods=["GET"])
@jwt_required
def get_badges():
    db = get_db()
    # Get all badges and which ones the user has earned
    all_badges = list(db.badges.find())
    earned_ids = [str(b["badge_id"]) for b in db.patient_badges.find({"patient_id": g.current_user["id"]})]
    
    results = []
    for b in all_badges:
        results.append({
            "id": str(b["_id"]),
            "title": b["title"],
            "description": b["description"],
            "icon": b["icon"],
            "earned": str(b["_id"]) in earned_ids,
            "earnedAt": next((p["earned_at"].isoformat() for p in db.patient_badges.find({"patient_id": g.current_user["id"], "badge_id": b["_id"]})), None)
        })
    return jsonify(results)
