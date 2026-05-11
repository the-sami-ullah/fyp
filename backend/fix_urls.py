import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()
MONGO_URI = os.getenv("MONGO_URI")
DB_NAME = os.getenv("DB_NAME", "OsteoX")

client = MongoClient(MONGO_URI)
db = client[DB_NAME]

analyses = list(db.analyses.find())
count = 0
for a in analyses:
    img_url = a.get("imageUrl", "")
    if img_url and "\\" in img_url:
        # Extract filename
        filename = img_url.split("\\")[-1]
        new_url = f"/uploads/{filename}"
        db.analyses.update_one(
            {"_id": a["_id"]},
            {"$set": {"imageUrl": new_url, "heatmapUrl": new_url}}
        )
        count += 1
        print(f"Fixed analysis: {filename}")

images = list(db.images.find())
for img in images:
    preview_url = img.get("preview_url", "")
    if preview_url and "\\" in preview_url:
        filename = preview_url.split("\\")[-1]
        new_url = f"/uploads/{filename}"
        db.images.update_one(
            {"_id": img["_id"]},
            {"$set": {"preview_url": new_url}}
        )
        print(f"Fixed image: {filename}")

print(f"Fixed {count} broken image URLs in analyses.")
