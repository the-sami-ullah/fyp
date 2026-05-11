"""
OsteoX Professional Database Seeder
Populates all MongoDB collections for a full system demonstration.
"""
import os
import sys
import datetime
import random
from bson import ObjectId

# Add backend directory to sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app.database import get_db, init_indexes
from app.services.auth_service import hash_password

def seed_database():
    db = get_db()
    
    print("Clearing existing collections...")
    collections = [
        "users", "analyses", "exercises", "exercise_plans", "patient_exercises",
        "badges", "patient_badges", "pain_logs", "synthetic_images", 
        "models", "experiments", "training_jobs", "contact_submissions",
        "audit_logs", "reports", "images"
    ]
    for collection in collections:
        db[collection].drop()
    
    print("Initializing indexes...")
    init_indexes()
    
    print("Seeding Users (One for each grade)...")
    users = [
        {
            "name": "Admin User",
            "email": "admin@osteox.com",
            "password_hash": hash_password("Admin@123"),
            "role": "Admin",
            "created_at": datetime.datetime.utcnow()
        },
        {
            "name": "Dr. Sarah Clinician",
            "email": "clinician@osteox.com",
            "password_hash": hash_password("Clinician@123"),
            "role": "Clinician",
            "created_at": datetime.datetime.utcnow()
        },
        {
            "name": "Dr. Ahmed Researcher",
            "email": "researcher@osteox.com",
            "password_hash": hash_password("Researcher@123"),
            "role": "Researcher",
            "created_at": datetime.datetime.utcnow()
        },
        {
            "name": "Grade 1 Patient",
            "email": "patient1@osteox.com",
            "password_hash": hash_password("Patient@123"),
            "role": "Patient",
            "currentKlGrade": 1,
            "analysisCount": 1,
            "lastAnalysisAt": datetime.datetime.utcnow(),
            "created_at": datetime.datetime.utcnow()
        },
        {
            "name": "Grade 2 Patient",
            "email": "patient2@osteox.com",
            "password_hash": hash_password("Patient@123"),
            "role": "Patient",
            "currentKlGrade": 2,
            "analysisCount": 1,
            "lastAnalysisAt": datetime.datetime.utcnow(),
            "created_at": datetime.datetime.utcnow()
        },
        {
            "name": "Grade 3 Patient",
            "email": "patient3@osteox.com",
            "password_hash": hash_password("Patient@123"),
            "role": "Patient",
            "currentKlGrade": 3,
            "analysisCount": 1,
            "lastAnalysisAt": datetime.datetime.utcnow(),
            "created_at": datetime.datetime.utcnow()
        },
        {
            "name": "Grade 4 Patient",
            "email": "patient4@osteox.com",
            "password_hash": hash_password("Patient@123"),
            "role": "Patient",
            "currentKlGrade": 4,
            "analysisCount": 1,
            "lastAnalysisAt": datetime.datetime.utcnow(),
            "created_at": datetime.datetime.utcnow()
        }
    ]
    user_results = db.users.insert_many(users)
    user_map = {u["email"]: str(u["_id"]) for u in users}
    
    print("Seeding Exercises Library...")
    exercises_data = [
        # Grade 1 (Mobility)
        {"normalizedKey": "walking", "displayName": "Walking", "grade": 1, "driveFileId": "1EaQMMvCDAehBhdsBtWt3FYJK55btpnei", "duration": 4, "active": True},
        {"normalizedKey": "knee_bending", "displayName": "Knee Bending", "grade": 1, "driveFileId": "19l22BVvZQ-M-hSeSq7tdv4Xbdl12k22t", "duration": 4, "active": True},
        {"normalizedKey": "sit_to_stand", "displayName": "Sit to Stand", "grade": 1, "driveFileId": "1KIGAGORC2-XaO4qepzO5bez5tkNgpiGb", "duration": 4, "active": True},
        {"normalizedKey": "ankle_bend", "displayName": "Ankle Bend", "grade": 1, "driveFileId": "10yoeAOeLTl8WDHtuhJ3BM80HZRmYq323", "duration": 4, "active": True},
        {"normalizedKey": "bend_knee_extension", "displayName": "Bend Knee Extension", "grade": 1, "driveFileId": "1YabZZKVPvumCT7DvQeUv-qo4aq4cJV45", "duration": 4, "active": True},
        
        # Grade 2 (Strength)
        {"normalizedKey": "quad_isometric", "displayName": "Quad Isometric", "grade": 2, "driveFileId": "103eCQDkfi3ZdjjfRd9VOfa_1AsLXdxwG", "duration": 4, "active": True},
        {"normalizedKey": "straight_leg_raise", "displayName": "Straight Leg Raise", "grade": 2, "driveFileId": "1KfuDqCBMp1GL-DnH8VLpRvlxrWhA-Hyx", "duration": 4, "active": True},
        {"normalizedKey": "final_calf_raise", "displayName": "Final Calf Raise", "grade": 2, "driveFileId": "1rMpxL1eFOrXgWiXgClVusPByUsxuc7cV", "duration": 4, "active": True},
        {"normalizedKey": "cycling", "displayName": "Cycling", "grade": 2, "driveFileId": "1uI4jlsUBUD0nQ-UwreJcCBU_t3zZPCrs", "duration": 4, "active": True},
        {"normalizedKey": "isokinetic", "displayName": "Isokinetic", "grade": 2, "driveFileId": "1SANcAUyASlGTw4bxzO-O08DXwH-i8zgP", "duration": 4, "active": True},
        {"normalizedKey": "step_up", "displayName": "Step Up", "grade": 2, "driveFileId": "1TCLJ9BKMXRTZBDJiOsl8o6xuaN0VjyoA", "duration": 4, "active": True},
        
        # Grade 3 (Stability & Agility)
        {"normalizedKey": "single_leg_balance", "displayName": "Single Leg Balance", "grade": 3, "driveFileId": "1r2Dps6J_qSZrtfgiCA6N1-FOP3PRv6dI", "duration": 4, "active": True},
        {"normalizedKey": "heel_to_toe_walk", "displayName": "Heel to Toe Walk", "grade": 3, "driveFileId": "1m1brS7SmieBdv08jzOqbuMf67doaSvAr", "duration": 4, "active": True},
        {"normalizedKey": "agility_ladder", "displayName": "Agility Ladder", "grade": 3, "driveFileId": "1yGpJfDdPySE6h1DneFMZoYZpRdOtkqYk", "duration": 4, "active": True},
        {"normalizedKey": "lateral_shuffle", "displayName": "Lateral Shuffle", "grade": 3, "driveFileId": "1ZyFXVYF44ysQv6kxJd9cPaki4ZDs9zNd", "duration": 4, "active": True},
        {"normalizedKey": "cone_drills", "displayName": "Cone Drills", "grade": 3, "driveFileId": "1PL57UsVLrUkKomAUvuOf629WbYFfq6SV", "duration": 4, "active": True},
        {"normalizedKey": "jumping", "displayName": "Jumping", "grade": 3, "driveFileId": "1H8NqTafd88NI5k3IlBKpHA6oPQ50wRBI", "duration": 4, "active": True},
        {"normalizedKey": "wallsquat", "displayName": "Wallsquat", "grade": 3, "driveFileId": "1ACDtcXtXn4e8OleGwCWxGQXCvMkI5Wrw", "duration": 4, "active": True},
    ]
    
    for ex in exercises_data:
        if ex["driveFileId"]:
            ex["videoUrl"] = f"https://drive.google.com/file/d/{ex['driveFileId']}/preview"
        else:
            ex["videoUrl"] = ""
        ex["createdAt"] = datetime.datetime.utcnow()
        ex["updatedAt"] = datetime.datetime.utcnow()
        
    ex_results = db.exercises.insert_many(exercises_data)
    ex_id_map = {ex["normalizedKey"]: str(ex["_id"]) for ex in exercises_data}
    ex_name_map = {ex["normalizedKey"]: ex["displayName"] for ex in exercises_data}

    print("Seeding Exercise Plans...")
    plans = [
        {
            "grade": 1,
            "title": "Beginner Knee Mobility (Grade 1)",
            "isActive": True,
            "weeks": [
                {
                    "week": 1,
                    "days": [
                        {"dayLabel": "Monday", "exerciseKeys": ["walking", "ankle_bend"], "isRestDay": False},
                        {"dayLabel": "Tuesday", "exerciseKeys": ["sit_to_stand", "knee_bending"], "isRestDay": False},
                        {"dayLabel": "Wednesday", "isRestDay": True},
                        {"dayLabel": "Thursday", "exerciseKeys": ["walking", "bend_knee_extension"], "isRestDay": False},
                        {"dayLabel": "Friday", "exerciseKeys": ["ankle_bend", "sit_to_stand"], "isRestDay": False},
                        {"dayLabel": "Saturday", "isRestDay": True},
                        {"dayLabel": "Sunday", "exerciseKeys": ["walking", "knee_bending"], "isRestDay": False},
                    ]
                }
            ]
        },
        {
            "grade": 2,
            "title": "Intermediate Knee Strength (Grade 2)",
            "isActive": True,
            "weeks": [
                {
                    "week": 1,
                    "days": [
                        {"dayLabel": "Monday", "exerciseKeys": ["quad_isometric", "final_calf_raise"], "isRestDay": False},
                        {"dayLabel": "Tuesday", "exerciseKeys": ["straight_leg_raise", "cycling"], "isRestDay": False},
                        {"dayLabel": "Wednesday", "isRestDay": True},
                        {"dayLabel": "Thursday", "exerciseKeys": ["step_up", "isokinetic"], "isRestDay": False},
                        {"dayLabel": "Friday", "exerciseKeys": ["final_calf_raise", "straight_leg_raise"], "isRestDay": False},
                        {"dayLabel": "Saturday", "isRestDay": True},
                        {"dayLabel": "Sunday", "exerciseKeys": ["quad_isometric", "isokinetic"], "isRestDay": False},
                    ]
                }
            ]
        },
        {
            "grade": 3,
            "title": "Advanced Joint Stability (Grade 3)",
            "isActive": True,
            "weeks": [
                {
                    "week": 1,
                    "days": [
                        {"dayLabel": "Monday", "exerciseKeys": ["single_leg_balance", "lateral_shuffle"], "isRestDay": False},
                        {"dayLabel": "Tuesday", "exerciseKeys": ["agility_ladder", "cone_drills"], "isRestDay": False},
                        {"dayLabel": "Wednesday", "isRestDay": True},
                        {"dayLabel": "Thursday", "exerciseKeys": ["jumping", "wallsquat"], "isRestDay": False},
                        {"dayLabel": "Friday", "exerciseKeys": ["heel_to_toe_walk", "agility_ladder"], "isRestDay": False},
                        {"dayLabel": "Saturday", "isRestDay": True},
                        {"dayLabel": "Sunday", "exerciseKeys": ["lateral_shuffle", "wallsquat"], "isRestDay": False},
                    ]
                }
            ]
        }
    ]
    
    # Process plans to include IDs and Names
    for plan in plans:
        for week in plan["weeks"]:
            for day in week["days"]:
                if not day["isRestDay"]:
                    day["exerciseIds"] = [ex_id_map[k] for k in day["exerciseKeys"]]
                    day["exerciseNames"] = [ex_name_map[k] for k in day["exerciseKeys"]]
                    day["note"] = f"Perform {plan['grade']} movements carefully."
        plan["createdAt"] = datetime.datetime.utcnow()
        plan["updatedAt"] = datetime.datetime.utcnow()
        
    db.exercise_plans.insert_many(plans)

    print("Seeding Analyses (Assigning grades to patients)...")
    analyses = []
    for i in range(1, 5):
        p_email = f"patient{i}@osteox.com"
        p_id = user_map[p_email]
        kl_grade = i
        label = ["Normal", "Doubtful", "Mild", "Moderate", "Severe"][i]
        
        analyses.append({
            "userId": p_id,
            "patientId": p_id,
            "uploadedByRole": "Patient",
            "imageUrl": f"/uploads/xray_p{i}.jpg",
            "modelName": "OsteoX-KL-Classifier",
            "modelApiName": "/predict",
            "predictedLabel": label,
            "predictedClass": kl_grade,
            "confidence": 95.0 - (i * 2),
            "klGrade": kl_grade,
            "findings": f"Signs consistent with Kellgren-Lawrence Grade {kl_grade}.",
            "recommendations": ["Follow assigned plan", "Monitor pain levels"],
            "status": "reviewed",
            "createdAt": datetime.datetime.utcnow() - datetime.timedelta(days=i),
            "reviewedBy": user_map["clinician@osteox.com"],
            "reviewedAt": datetime.datetime.utcnow()
        })
    db.analyses.insert_many(analyses)

    print("Seeding Sample Progress Data...")
    today = datetime.datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    for i in range(1, 4): # Only for grades 1, 2, 3
        p_email = f"patient{i}@osteox.com"
        p_id = user_map[p_email]
        
        # Pain logs
        pain_logs = []
        for d in range(14):
            date = today - datetime.timedelta(days=d)
            pain_logs.append({
                "patient_id": p_id,
                "date": date,
                "pain_level": random.randint(2, 5),
                "created_at": date
            })
        db.pain_logs.insert_many(pain_logs)
        
        # Patient exercises (Scheduled)
        patient_ex = []
        for d in range(7):
            date = today - datetime.timedelta(days=d)
            # Find relevant exercises for this grade
            grade_ex = [e for e in exercises_data if e["grade"] == i]
            for ex in random.sample(grade_ex, 2):
                patient_ex.append({
                    "patient_id": p_id,
                    "exercise_id": ex_id_map[ex["normalizedKey"]],
                    "scheduled_date": date,
                    "scheduled_time": "09:00",
                    "completed": d > 0, # Today is not completed yet
                    "completed_at": date + datetime.timedelta(hours=9) if d > 0 else None
                })
        db.patient_exercises.insert_many(patient_ex)

    print("Seeding Synthetic & Model Data...")
    # Just minimal for now
    db.synthetic_images.insert_one({
        "url": "/uploads/synthetic/demo.jpg", "kl_grade": 2, "fid_score": 40.5, "generated_by": user_map["researcher@osteox.com"]
    })
    db.models.insert_one({"name": "OsteoNet-v1", "type": "CNN", "status": "active", "accuracy": 92.5})

    print("Seeding Badges...")
    badges = [
        {"title": "Early Bird", "description": "Complete an exercise before 8 AM", "icon": "🌅"},
        {"title": "Consistency King", "description": "7 day exercise streak", "icon": "👑"},
        {"title": "Pain Warrior", "description": "Log pain levels for 30 days", "icon": "🛡️"}
    ]
    badge_results = db.badges.insert_many(badges)
    
    # Give one badge to patient 1
    db.patient_badges.insert_one({
        "patient_id": user_map["patient1@osteox.com"],
        "badge_id": badge_results.inserted_ids[0],
        "earned_at": datetime.datetime.utcnow()
    })

    print("\nDatabase seeded perfectly!")
    print(f"Test Credentials (Password: Patient@123):")
    for i in range(1, 5):
        print(f"  KL Grade {i}: patient{i}@osteox.com")

if __name__ == "__main__":
    seed_database()
