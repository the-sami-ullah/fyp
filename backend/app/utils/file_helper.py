import os
from werkzeug.utils import secure_filename
from flask import current_app, abort

def allowed_file(filename: str) -> bool:
    ext = filename.rsplit(".", 1)[-1].lower()
    return "." in filename and ext in current_app.config["ALLOWED_EXTENSIONS"]

def save_file(file_storage):
    """Validate and save an uploaded file, returning its relative URL."""
    if not file_storage:
        abort(400, description="No file supplied")

    filename = secure_filename(file_storage.filename)
    if not allowed_file(filename):
        abort(400, description="File type not allowed")

    upload_dir = current_app.config["UPLOAD_FOLDER"]
    file_path = os.path.join(upload_dir, filename)

    # Prevent overwriting – add a timestamp if file exists locally
    if os.path.exists(file_path):
        name, ext = os.path.splitext(filename)
        filename = f"{name}_{int(os.path.getmtime(file_path))}{ext}"
        file_path = os.path.join(upload_dir, filename)

    # Save locally
    file_storage.save(file_path)

    # Return local relative path
    # Ensure forward slashes for URLs, even on Windows
    return f"/uploads/{filename}"
