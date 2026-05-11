import os
from flask import Blueprint, jsonify, request, g
from app.utils.decorators import jwt_required
from app.utils.file_helper import save_file
from app.database import get_db
from bson import ObjectId
import json
from datetime import datetime

bp = Blueprint("image", __name__)

@bp.route("/upload", methods=["POST"])
@jwt_required
def upload_image():
    if "image" not in request.files:
        return jsonify({"error": "No image file provided"}), 400
        
    file = request.files["image"]
    if file.filename == "":
        return jsonify({"error": "No selected file"}), 400
        
    # Check file size (limit to 5MB)
    file.seek(0, os.SEEK_END)
    file_size = file.tell()
    file.seek(0) # Reset file pointer
    
    if file_size > 5 * 1024 * 1024:
        return jsonify({"error": "File size exceeds 5MB limit"}), 400
        
    try:
        # Get relative URL
        file_url = save_file(file)
        
        # Calculate absolute path for inference
        from flask import current_app
        filename = file_url.split("/")[-1]
        file_path = os.path.join(current_app.config["UPLOAD_FOLDER"], filename)
        
        # Ensure file_url uses forward slashes
        file_url = file_url.replace("\\", "/")
        
        db = get_db()
        user_id = g.current_user["id"]
        
        image_doc = {
            "userId": user_id,
            "patientId": user_id,
            "file_name": file.filename,
            "file_path": file_path,
            "upload_date": datetime.utcnow(),
            "preview_url": file_url,
            "status": "completed",
            "created_at": datetime.utcnow()
        }
        res = db.images.insert_one(image_doc)
        
        # Enforce 5 images limit per user
        user_images = list(db.images.find({"userId": user_id}).sort("upload_date", -1))
        if len(user_images) > 5:
            # Get images to delete (all after the 5th)
            images_to_delete = user_images[5:]
            for img_to_del in images_to_delete:
                # Delete physical file
                del_path = img_to_del.get("file_path")
                if del_path and os.path.exists(del_path):
                    try:
                        os.remove(del_path)
                    except Exception as e:
                        print(f"Failed to delete file {del_path}: {e}")
                
                # Delete from DB
                db.images.delete_one({"_id": img_to_del["_id"]})
                
                # Also delete associated analyses to save space
                db.analyses.delete_many({"imageUrl": img_to_del.get("preview_url")})
        
        return jsonify({
            "id": str(res.inserted_id),
            "fileName": file.filename,
            "previewUrl": file_url,
            "status": "completed"
        }), 201
    except Exception as e:
        print(f"Upload error: {str(e)}")
        return jsonify({"error": str(e)}), 400

@bp.route("/upload/xray", methods=["POST"])
@jwt_required
def upload_xray():
    """Specific endpoint for X-ray uploads as requested."""
    return upload_image()

@bp.route("/images", methods=["GET"])
@jwt_required
def get_user_images():
    db = get_db()
    images = list(db.images.find({"userId": g.current_user["id"]}).sort("upload_date", -1))
    results = []
    for img in images:
        results.append({
            "id": str(img["_id"]),
            "fileName": img.get("file_name"),
            "fileSize": img.get("file_size"),
            "uploadDate": img.get("upload_date").isoformat() if img.get("upload_date") else None,
            "previewUrl": img.get("preview_url"),
            "status": img.get("status")
        })
    return jsonify(results)

@bp.route("/images/<image_id>", methods=["GET"])
@jwt_required
def get_image(image_id):
    db = get_db()
    img = db.images.find_one({"_id": ObjectId(image_id)})
    if not img:
        return jsonify({"error": "Image not found"}), 404
        
    return jsonify({
        "id": str(img["_id"]),
        "fileName": img.get("file_name"),
        "fileSize": img.get("file_size"),
        "uploadDate": img.get("upload_date").isoformat() if img.get("upload_date") else None,
        "previewUrl": img.get("preview_url"),
        "status": img.get("status"),
        "kneeSide": img.get("knee_side"),
        "painLevel": img.get("pain_level"),
        "imagingDate": img.get("imaging_date")
    })

@bp.route("/images/<image_id>", methods=["DELETE"])
@jwt_required
def delete_image(image_id):
    db = get_db()
    db.images.delete_one({"_id": ObjectId(image_id), "userId": g.current_user["id"]})
    return jsonify({"message": "deleted"})

@bp.route("/preprocess", methods=["POST"])
@jwt_required
def preprocess_image():
    data = request.get_json()
    image_id = data.get("imageId")
    return jsonify({
        "processedUrl": f"/uploads/{image_id}.jpg"
    })
