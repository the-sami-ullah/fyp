import bcrypt, jwt, datetime
from app.config import Config
from app.database import get_db
from bson.objectid import ObjectId

def hash_password(plain: str) -> bytes:
    return bcrypt.hashpw(plain.encode("utf-8"), bcrypt.gensalt())

def verify_password(plain: str, hashed: bytes) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed)

def create_user(name, email, password, role, extra=None):
    db = get_db()
    if db.users.find_one({"email": email}):
        raise ValueError("User with this email already exists")
    pwd_hash = hash_password(password)
    user_doc = {
        "name": name,
        "email": email,
        "password_hash": pwd_hash,
        "role": role,
        "created_at": datetime.datetime.utcnow(),
    }
    if extra:
        user_doc.update(extra)
    result = db.users.insert_one(user_doc)
    user_doc["id"] = str(result.inserted_id)
    user_doc.pop("_id")
    user_doc.pop("password_hash")
    return user_doc

def generate_tokens(user_id: str):
    now = datetime.datetime.utcnow()
    exp = now + datetime.timedelta(hours=Config.JWT_ACCESS_TOKEN_EXPIRES_HOURS)

    payload = {
        "user_id": user_id,
        "exp": exp,
        "iat": now,
    }
    token = jwt.encode(payload, Config.JWT_SECRET_KEY, algorithm="HS256")
    refresh_payload = {
        "user_id": user_id,
        "iat": now,
        "type": "refresh",
    }
    refresh_token = jwt.encode(
        refresh_payload, Config.JWT_SECRET_KEY, algorithm="HS256"
    )
    return token, refresh_token

def get_user_by_id(user_id: str):
    db = get_db()
    user = db.users.find_one({"_id": ObjectId(user_id)})
    if not user:
        return None
    user["id"] = str(user["_id"])
    user.pop("_id")
    user.pop("password_hash", None)
    return user
