from flask import Blueprint, jsonify, request
import datetime
from app.database import get_db

bp = Blueprint("public", __name__)

@bp.route("/stats", methods=["GET"])
def stats():
    db = get_db()
    total_users = db.users.count_documents({})
    total_preds = db.analyses.count_documents({})
    
    return jsonify({
        "totalUsers": total_users,
        "totalAnalyses": total_preds,
        "activePatients": db.users.count_documents({"role": "Patient"}),
    })

@bp.route("/features", methods=["GET"])
def features():
    # Features can stay static as they describe system capabilities
    FEATURES = [
        {"id": 1, "title": "AI‑powered KL Grade", "description": "Automatic knee OA grading"},
        {"id": 2, "title": "Exercise Planner", "description": "Personalized rehab plans"},
        {"id": 3, "title": "Synthetic Imaging", "description": "Generate grade‑matched X‑rays"},
    ]
    return jsonify(FEATURES)

@bp.route("/exercises", methods=["GET"])
def exercises():
    db = get_db()
    grade = request.args.get("grade")
    query = {}
    if grade:
        query["grade"] = int(grade)
    
    exercises = list(db.exercises.find(query))
    results = []
    for ex in exercises:
        ex["id"] = str(ex["_id"])
        del ex["_id"]
        results.append(ex)
    return jsonify(results)

@bp.route("/team", methods=["GET"])
def team():
    db = get_db()
    users = list(db.users.find({}, {"name": 1, "role": 1, "avatar": 1}).limit(10))
    results = []
    for u in users:
        u["id"] = str(u["_id"])
        del u["_id"]
        results.append(u)
    return jsonify(results)

@bp.route("/contact/submit", methods=["POST"])
def contact_submit():
    data = request.get_json()
    db = get_db()
    db.contact_submissions.insert_one(
        {
            "name": data.get("name"),
            "email": data.get("email"),
            "message": data.get("message"),
            "created_at": datetime.datetime.utcnow(),
        }
    )
    return jsonify({"message": "Contact form submitted"}), 201
