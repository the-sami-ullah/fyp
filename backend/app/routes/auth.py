from flask import Blueprint, request, jsonify, g
from app.services.auth_service import (
    create_user,
    generate_tokens,
    get_user_by_id,
    verify_password,
)
from app.utils.decorators import jwt_required
from app.utils.validators import RegisterSchema, validate_schema
from app.database import get_db

bp = Blueprint("auth", __name__)

@bp.route("/register", methods=["POST"])
@validate_schema(RegisterSchema)
def register():
    data = g.validated_data
    try:
        user = create_user(
            name=data["name"],
            email=data["email"],
            password=data["password"],
            role=data["role"],
        )
    except ValueError as e:
        return jsonify({"error": str(e)}), 400

    token, refresh = generate_tokens(user["id"])
    return jsonify({
        "success": True,
        "message": "Registration successful",
        "user": user, 
        "token": token, 
        "refreshToken": refresh
    }), 201


@bp.route("/login", methods=["POST"])
def login():
    req = request.get_json()
    email = req.get("email")
    password = req.get("password")
    role = req.get("role")
    if not all([email, password, role]):
        return jsonify({"error": "Missing credentials"}), 400

    db = get_db()
    user = db.users.find_one({"email": email, "role": role})
    if not user or not verify_password(password, user["password_hash"]):
        return jsonify({"error": "Invalid email/password/role"}), 401

    token, refresh = generate_tokens(str(user["_id"]))
    user_res = {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
        "avatar": user.get("avatar"),
        "createdAt": user["created_at"].isoformat(),
    }
    return jsonify({"user": user_res, "token": token, "refreshToken": refresh})


@bp.route("/profile", methods=["GET"])
@jwt_required
def me():
    current_user = g.current_user
    return jsonify(current_user)


@bp.route("/logout", methods=["POST"])
@jwt_required
def logout():
    # Stateless JWT – client discards token; we can optionally blacklist.
    return jsonify({"message": "Logged out successfully"}), 200
