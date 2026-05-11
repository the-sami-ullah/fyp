"""
MongoDB connection manager.
Uses PyMongo to connect to MongoDB Atlas.
"""
from pymongo import MongoClient, ASCENDING
from app.config import Config

_client = None
_db = None


def get_db():
    """Get the MongoDB database instance."""
    global _client, _db
    if _db is None:
        _client = MongoClient(Config.MONGO_URI)
        _db = _client[Config.DB_NAME]
    return _db


def close_db():
    """Close the MongoDB connection."""
    global _client, _db
    if _client:
        _client.close()
        _client = None
        _db = None


def init_indexes():
    """Create indexes for performance on the Atlas free tier."""
    db = get_db()

    # Users
    db.users.create_index([("email", ASCENDING)], unique=True)
    db.users.create_index([("role", ASCENDING)])

    # Analyses
    db.analyses.create_index([("patient_id", ASCENDING)])
    db.analyses.create_index([("status", ASCENDING)])
    db.analyses.create_index([("created_at", ASCENDING)])

    # Exercises
    db.exercises.create_index([("grade", ASCENDING)])

    # Patient exercises
    db.patient_exercises.create_index([("patient_id", ASCENDING)])
    db.patient_exercises.create_index([("scheduled_date", ASCENDING)])

    # Pain logs
    db.pain_logs.create_index([("patient_id", ASCENDING)])
    db.pain_logs.create_index([("date", ASCENDING)])

    # Synthetic images
    db.synthetic_images.create_index([("kl_grade", ASCENDING)])
    db.synthetic_images.create_index([("created_at", ASCENDING)])

    # Contact submissions
    db.contact_submissions.create_index([("created_at", ASCENDING)])

    # Training jobs
    db.training_jobs.create_index([("status", ASCENDING)])
    db.training_jobs.create_index([("started_by", ASCENDING)])

    # Models
    db.models.create_index([("status", ASCENDING)])
    db.models.create_index([("type", ASCENDING)])

    # Audit logs
    db.audit_logs.create_index([("user_id", ASCENDING)])
    db.audit_logs.create_index([("timestamp", ASCENDING)])
    db.audit_logs.create_index([("action", ASCENDING)])

    # Reports
    db.reports.create_index([("generated_by", ASCENDING)])
    db.reports.create_index([("patient_id", ASCENDING)])
    db.reports.create_index([("generated_at", ASCENDING)])

    # Achievements
    db.achievements.create_index([("patient_id", ASCENDING)])
    db.achievements.create_index([("achieved", ASCENDING)])

    # Notifications
    db.notifications.create_index([("user_id", ASCENDING)])
    db.notifications.create_index([("read", ASCENDING)])
    db.notifications.create_index([("created_at", ASCENDING)])

    # Images
    db.images.create_index([("patient_id", ASCENDING)])
    db.images.create_index([("upload_date", ASCENDING)])

    print("Database indexes created successfully.")
