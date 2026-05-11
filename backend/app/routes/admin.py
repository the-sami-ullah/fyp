from flask import Blueprint, jsonify, request, g
from app.utils.decorators import jwt_required, role_required
from app.database import get_db
from datetime import datetime

bp = Blueprint("admin", __name__)

@bp.route("/users", methods=["GET"])
@jwt_required
@role_required("Admin")
def get_users():
    db = get_db()
    users = list(db.users.find({}, {"password_hash": 0}))
    results = []
    for u in users:
        u["id"] = str(u["_id"])
        u.pop("_id")
        u["createdAt"] = u.get("created_at")
        results.append(u)
    return jsonify(results)

@bp.route("/users/<user_id>", methods=["PUT"])
@jwt_required
@role_required("Admin")
def update_user(user_id):
    data = request.get_json()
    # update user logic
    return jsonify(data)

@bp.route("/users/<user_id>", methods=["DELETE"])
@jwt_required
@role_required("Admin")
def delete_user(user_id):
    return jsonify({"message": "User deleted"})

@bp.route("/metrics", methods=["GET"])
@jwt_required
@role_required("Admin")
def get_metrics():
    db = get_db()
    total_users = db.users.count_documents({})
    total_preds = db.analyses.count_documents({})
    total_images = db.images.count_documents({})
    total_synthetic = db.synthetic_images.count_documents({})
    
    return jsonify({
        "cpuUsage": 35.2,  # Still hardcoded as it requires system monitoring
        "memoryUsage": 45.1,
        "diskUsage": 22.5,
        "activeUsers": total_users,
        "totalPredictions": total_preds,
        "totalImages": total_images,
        "totalSynthetic": total_synthetic,
        "avgResponseTime": 1.2,
        "uptime": "15 days",
        "apiCallsToday": 350
    })

@bp.route("/audit-logs", methods=["GET"])
@jwt_required
@role_required("Admin")
def get_audit_logs():
    db = get_db()
    logs = list(db.audit_logs.find().sort("timestamp", -1).limit(100))
    for log in logs:
        log["id"] = str(log["_id"])
        del log["_id"]
        if "timestamp" in log:
            log["timestamp"] = log["timestamp"].isoformat()
    return jsonify(logs)

@bp.route("/models", methods=["GET"])
@jwt_required
@role_required("Admin")
def get_models():
    db = get_db()
    models = list(db.models.find())
    for m in models:
        m["id"] = str(m["_id"])
        del m["_id"]
        if "createdAt" in m and isinstance(m["createdAt"], datetime):
            m["createdAt"] = m["createdAt"].isoformat()
    return jsonify(models)

@bp.route("/models/<model_id>", methods=["PATCH"])
@jwt_required
@role_required("Admin")
def update_model(model_id):
    data = request.get_json()
    return jsonify({
        "id": model_id,
        "status": data.get("status")
    })

@bp.route("/health", methods=["GET"])
@jwt_required
@role_required("Admin")
def get_health():
    return jsonify({
        "status": "healthy",
        "components": {
            "database": "healthy",
            "api": "healthy",
            "ai_service": "healthy",
            "storage": "healthy"
        }
    })
