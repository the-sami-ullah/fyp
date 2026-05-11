import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()
MONGO_URI = os.getenv("MONGO_URI")
DB_NAME = os.getenv("DB_NAME", "OsteoX")

client = MongoClient(MONGO_URI)
db = client[DB_NAME]

analyses = list(db.analyses.find())
for a in analyses:
    print(a.get("imageUrl"))
