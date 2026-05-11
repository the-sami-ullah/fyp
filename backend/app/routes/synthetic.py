from flask import Blueprint, jsonify, request, g
from app.utils.decorators import jwt_required, role_required
from app.database import get_db
import random
from datetime import datetime
import uuid

bp = Blueprint("synthetic", __name__)

@bp.route("/generate", methods=["POST"])
@jwt_required
@role_required("Researcher", "Admin")
def generate_synthetic():
    data = request.get_json()
    kl_grade = data.get("klGrade", 0)
    count = data.get("count", 1)
    
    db = get_db()
    new_images = []
    
    for i in range(count):
        image_doc = {
            "url": f"/uploads/synthetic/{uuid.uuid4().hex}.jpg",
            "kl_grade": kl_grade,
            "fid_score": round(random.uniform(35, 50), 2),
            "ssim_score": round(random.uniform(0.75, 0.95), 2),
            "created_at": datetime.utcnow(),
            "is_verified": False,
            "generated_by": g.current_user["id"]
        }
        res = db.synthetic_images.insert_one(image_doc)
        image_doc["id"] = str(res.inserted_id)
        image_doc.pop("_id")
        
        # map to frontend
        image_doc["klGrade"] = image_doc.pop("kl_grade")
        image_doc["fidScore"] = image_doc.pop("fid_score")
        image_doc["ssimScore"] = image_doc.pop("ssim_score")
        image_doc["createdAt"] = image_doc.pop("created_at")
        image_doc["isVerified"] = image_doc.pop("is_verified")
        
        new_images.append(image_doc)
        
    return jsonify({
        "jobId": str(uuid.uuid4()),
        "status": "completed",
        "images": new_images,
        "estimatedTime": count * 2
    }), 201

@bp.route("/", methods=["GET"])
@jwt_required
def get_gallery():
    try:
        db = get_db()
        grade = request.args.get("grade", type=int)
        
        query = {}
        if grade is not None:
            query["kl_grade"] = grade
            
        images = list(db.synthetic_images.find(query).sort("created_at", -1))
        
        results = []
        for img in images:
            results.append({
                "id": str(img["_id"]),
                "url": img.get("url", ""),
                "klGrade": img.get("kl_grade", 0),
                "fidScore": img.get("fid_score", 0),
                "ssimScore": img.get("ssim_score", 0),
                "createdAt": img.get("created_at"),
                "isVerified": img.get("is_verified", False)
            })
            
        return jsonify(results)
    except Exception as e:
        return jsonify({"error": f"Failed to fetch gallery: {str(e)}"}), 500

@bp.route("/metrics", methods=["GET"])
@jwt_required
def get_metrics():
    try:
        db = get_db()
        total = db.synthetic_images.count_documents({})
        
        avg_fid = 42.3
        avg_ssim = 0.86
        
        if total > 0:
            pipeline = [{"$group": {"_id": None, "avg_fid": {"$avg": "$fid_score"}, "avg_ssim": {"$avg": "$ssim_score"}}}]
            agg_results = list(db.synthetic_images.aggregate(pipeline))
            if agg_results:
                avg_fid = agg_results[0].get("avg_fid", 42.3)
                avg_ssim = agg_results[0].get("avg_ssim", 0.86)
        
        return jsonify({
            "fid": round(avg_fid, 2),
            "ssim": round(avg_ssim, 2),
            "psnr": 28.5,
            "totalImages": total,
            "lastUpdated": datetime.utcnow().isoformat()
        })
    except Exception as e:
        return jsonify({"error": f"Failed to fetch metrics: {str(e)}"}), 500

@bp.route("/compare", methods=["POST"])
@jwt_required
def compare_images():
    data = request.get_json()
    real_id = data.get("realImageId")
    synth_id = data.get("syntheticImageId")
    
    # Simulated comparison logic
    fid_diff = round(random.uniform(5, 20), 2)
    ssim_diff = round(random.uniform(0.01, 0.1), 2)
    similarity = round(random.uniform(70, 95), 1)
    
    return jsonify({
        "fidDifference": fid_diff,
        "ssimDifference": ssim_diff,
        "visualSimilarity": similarity
    })
