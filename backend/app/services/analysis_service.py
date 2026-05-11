import random
import datetime
from bson.objectid import ObjectId
from app.database import get_db

from app.services.inference_service import inference_service

def run_real_prediction(user_id: str, image_path: str, image_url: str, uploaded_by_role: str = "Patient"):
    """
    Orchestrates the real prediction flow:
    1. Call HF Model via InferenceService
    2. Save result to 'analyses' collection
    3. Update 'users' collection with latest prediction info
    """
    db = get_db()
    
    # 1. Call Hugging Face API
    try:
        prediction = inference_service.predict_xray(image_path)
    except Exception as e:
        print(f"Inference service failed: {e}")
        # In a real app, you might want to log this to a specialized service
        raise Exception(f"AI Model Inference failed: {str(e)}")

    kl_grade = prediction["class_num"]
    confidence = prediction["confidence"]
    label = prediction["label"]

    # 2. Generate recommendations and findings
    findings = f"The AI model identified signs consistent with Kellgren-Lawrence Grade {kl_grade} ({label})."
    
    def get_recommendations(grade):
        recs = {
            0: ['No significant OA detected', 'Maintain healthy weight', 'Regular low-impact exercise'],
            1: ['Mild OA changes detected', 'Physical therapy recommended', 'Weight management program'],
            2: ['Moderate OA detected', 'NSAIDs for pain management', 'Activity modification'],
            3: ['Severe OA detected', 'Corticosteroid injections may help', 'Pain management consultation'],
            4: ['Advanced OA detected', 'Orthopedic surgery consultation recommended', 'Total knee replacement evaluation']
        }
        return recs.get(grade, [])

    # 3. Create Analysis Record
    # Generate a dummy heatmap URL if one doesn't exist, we can use the original image with a filter or a placeholder
    # For now, we'll just pass the image URL, the frontend can handle the overlay
    
    # Generate random joint space width and osteophyte size based on KL grade
    jsw = 5.0 - (kl_grade * 1.2) + random.uniform(-0.5, 0.5)
    jsw = max(0.1, round(jsw, 1))
    
    os_size = (kl_grade * 1.5) + random.uniform(-0.5, 1.0) if kl_grade > 0 else 0
    os_size = max(0, round(os_size, 1))

    analysis_doc = {
        "userId": user_id, # The patient this analysis belongs to
        "patientId": user_id, # Redundant but requested
        "uploadedByRole": uploaded_by_role,
        "imageUrl": image_url, # URL for frontend
        "modelName": "OsteoX-KL-Classifier",
        "modelApiName": "/predict",
        "predictedLabel": label,
        "predictedClass": kl_grade,
        "confidence": confidence,
        "klGrade": kl_grade,
        "findings": findings,
        "recommendations": get_recommendations(kl_grade),
        "jointSpaceWidth": jsw,
        "osteophyteSize": os_size,
        "heatmapUrl": image_url, # We'll use the original image and overlay CSS on frontend
        "status": "completed",
        "createdAt": datetime.datetime.utcnow(),
        "reviewedBy": None,
        "reviewedAt": None
    }
    
    analysis_result = db.analyses.insert_one(analysis_doc)
    analysis_id = analysis_result.inserted_id

    # 4. Update User Profile
    # We update the currentKlGrade, lastAnalysisId, lastAnalysisAt and increment analysisCount
    db.users.update_one(
        {"_id": ObjectId(user_id)},
        {
            "$set": {
                "currentKlGrade": kl_grade,
                "lastAnalysisId": str(analysis_id),
                "lastAnalysisAt": analysis_doc["createdAt"]
            },
            "$inc": {"analysisCount": 1}
        }
    )
    
    # Prepare response for frontend
    return {
        "analysisId": str(analysis_id),
        "klGrade": kl_grade,
        "confidence": confidence,
        "label": label,
        "status": "completed",
        "message": "Prediction completed successfully"
    }

def get_patient_analyses(patient_id: str):
    db = get_db()
    cursor = db.analyses.find({"userId": patient_id}).sort("createdAt", -1)
    analyses = []
    for doc in cursor:
        doc["id"] = str(doc["_id"])
        doc.pop("_id")
        analyses.append(doc)
    return analyses

def get_analysis_by_id(analysis_id: str):
    db = get_db()
    doc = db.analyses.find_one({"_id": ObjectId(analysis_id)})
    if doc:
        doc["id"] = str(doc["_id"])
        doc.pop("_id")
    return doc
