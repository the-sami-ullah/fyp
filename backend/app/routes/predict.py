import os
from flask import Blueprint, jsonify, request, g
from datetime import datetime
from app.utils.decorators import jwt_required
from app.services.analysis_service import run_real_prediction, get_analysis_by_id
from app.database import get_db
from bson import ObjectId

bp = Blueprint("predict", __name__)

from app.services.analysis_service import run_real_prediction, get_analysis_by_id

@bp.route("/predict", methods=["POST"])
@jwt_required
def predict_analysis():
    data = request.get_json()
    image_id = data.get("imageId")
    
    if not image_id:
        return jsonify({"error": "imageId is required"}), 400
        
    try:
        db = get_db()
        # Find the image document to get the file path
        # Assuming images are stored in a way that InferenceService can access
        img_doc = db.images.find_one({"_id": ObjectId(image_id)})
        if not img_doc:
            return jsonify({"error": "Image document not found in database"}), 404
            
        # Get the absolute path if it's a local file, or handle accordingly
        # For this integration, we assume img_doc['file_path'] is the path to the X-ray
        image_path = img_doc.get("file_path")
        image_url = img_doc.get("preview_url")
        if not image_path or not os.path.exists(image_path):
             return jsonify({"error": "Physical image file not found on server"}), 404

        # Run real prediction
        result = run_real_prediction(
            user_id=g.current_user["id"],
            image_path=image_path,
            image_url=image_url,
            uploaded_by_role=g.current_user.get("role", "Patient")
        )
        print(f"Prediction result: {result}")
        return jsonify(result), 201
    except Exception as e:
        print(f"Prediction error in route: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({"error": f"Prediction failed: {str(e)}"}), 500

@bp.route("/<prediction_id>", methods=["GET"])
@jwt_required
def get_prediction(prediction_id):
    try:
        result = get_analysis_by_id(prediction_id)
        if not result:
            return jsonify({"error": "Prediction not found"}), 404
            
        frontend_result = {
            "id": result["id"],
            "imageId": result.get("image_url", "").split("/")[-1].replace(".jpg", ""),
            "imageUrl": result.get("imageUrl", result.get("image_url", "")),
            "klGrade": result.get("klGrade", 0),
            "confidence": result.get("confidence", 0),
            "jointSpaceWidth": result.get("jointSpaceWidth", 0),
            "osteophyteSize": result.get("osteophyteSize", 0),
            "heatmapUrl": result.get("heatmapUrl", ""),
            "recommendations": result.get("recommendations", []),
            "createdAt": result.get("createdAt", result.get("created_at"))
        }
        return jsonify(frontend_result)
    except Exception as e:
        return jsonify({"error": f"Failed to fetch prediction: {str(e)}"}), 400

@bp.route("/history", methods=["GET"])
@jwt_required
def get_prediction_history():
    db = get_db()
    # Check both userId and patient_id to be safe
    analyses = list(db.analyses.find({
        "$or": [
            {"userId": g.current_user["id"]},
            {"patient_id": g.current_user["id"]},
            {"patientId": g.current_user["id"]}
        ]
    }).sort("createdAt", -1))
    
    history = []
    for a in analyses:
        # Support both real prediction structure and seeded structure
        prediction = a.get("prediction", {})
        
        # Handle date field variations
        date_val = a.get("createdAt") or a.get("created_at")
        date_str = date_val.isoformat() if isinstance(date_val, datetime) else date_val
        
        history.append({
            "id": str(a["_id"]),
            "date": date_str,
            "klGrade": prediction.get("kl_grade") or a.get("klGrade", 0),
            "confidence": prediction.get("confidence") or a.get("confidence", 0),
            "imageUrl": a.get("imageUrl") or a.get("image_url") or a.get("preview_url", "")
        })
    return jsonify(history)
