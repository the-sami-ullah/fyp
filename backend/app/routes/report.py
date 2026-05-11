from flask import Blueprint, jsonify, request, g, send_file
from app.utils.decorators import jwt_required
from app.database import get_db
from bson import ObjectId
from datetime import datetime
import uuid
import io

bp = Blueprint("report", __name__)

@bp.route("/generate", methods=["POST"])
@jwt_required
def generate_report():
    data = request.get_json()
    
    db = get_db()
    report_doc = {
        "title": f"{data.get('type', 'Report').title()} Report",
        "type": data.get("type"),
        "format": data.get("format"),
        "patient_id": g.current_user["id"],
        "generated_by": g.current_user["id"],
        "generated_at": datetime.utcnow(),
        "url": "#", # This would be the real S3/Local path
        "size": 1024 * 1024,
        "created_at": datetime.utcnow()
    }
    res = db.reports.insert_one(report_doc)
    
    return jsonify({
        "id": str(res.inserted_id),
        "title": report_doc["title"],
        "generatedAt": report_doc["generated_at"].isoformat(),
        "generatedBy": g.current_user["name"],
        "url": report_doc["url"],
        "size": report_doc["size"]
    }), 201

@bp.route("/", methods=["GET"])
@jwt_required
def get_reports():
    db = get_db()
    reports = list(db.reports.find({"patient_id": g.current_user["id"]}).sort("generated_at", -1))
    results = []
    for r in reports:
        results.append({
            "id": str(r["_id"]),
            "title": r.get("title"),
            "generatedAt": r.get("generated_at").isoformat(),
            "generatedBy": g.current_user["name"],
            "url": r.get("url"),
            "size": r.get("size")
        })
    return jsonify(results)

@bp.route("/download/<report_id>", methods=["GET"])
@jwt_required
def download_report(report_id):
    # send a dummy PDF for now
    pdf_content = b"%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n"
    return send_file(
        io.BytesIO(pdf_content),
        mimetype="application/pdf",
        as_attachment=True,
        download_name=f"report_{report_id}.pdf"
    )

@bp.route("/<report_id>", methods=["DELETE"])
@jwt_required
def delete_report(report_id):
    return jsonify({"message": "deleted"})
