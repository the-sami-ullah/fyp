"""
JWT authentication and role-based access control decorators.
"""
from functools import wraps
from flask import request, jsonify, g
import jwt
from app.config import Config
from app.database import get_db
from bson import ObjectId


def jwt_required(f):
    """Decorator that verifies JWT token and attaches user to g.current_user."""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None

        # Extract token from Authorization header
        auth_header = request.headers.get('Authorization')
        if auth_header and auth_header.startswith('Bearer '):
            token = auth_header.split(' ')[1]

        if not token:
            return jsonify({"error": "Authentication token is missing"}), 401

        try:
            # Decode the JWT token
            payload = jwt.decode(token, Config.JWT_SECRET_KEY, algorithms=["HS256"])
            user_id = payload.get("user_id")

            # Fetch user from database
            db = get_db()
            user = db.users.find_one({"_id": ObjectId(user_id)})

            if not user:
                return jsonify({"error": "User not found"}), 401

            # Convert ObjectId to string and remove password hash
            user["id"] = str(user["_id"])
            del user["_id"]
            user.pop("password_hash", None)

            # Attach user to flask's g context
            g.current_user = user

        except jwt.ExpiredSignatureError:
            return jsonify({"error": "Token has expired"}), 401
        except jwt.InvalidTokenError:
            return jsonify({"error": "Invalid token"}), 401
        except Exception as e:
            return jsonify({"error": f"Authentication failed: {str(e)}"}), 401

        return f(*args, **kwargs)
    return decorated


def role_required(*roles):
    """
    Decorator that checks if the authenticated user has one of the allowed roles.
    Must be used AFTER @jwt_required.
    
    Usage:
        @jwt_required
        @role_required('Admin', 'Clinician')
        def my_route():
            ...
    """
    def decorator(f):
        @wraps(f)
        def decorated(*args, **kwargs):
            user = getattr(g, 'current_user', None)
            if not user:
                return jsonify({"error": "Authentication required"}), 401

            user_role = user.get('role', '')
            if user_role not in roles:
                return jsonify({
                    "error": f"Access denied. Required role(s): {', '.join(roles)}"
                }), 403

            return f(*args, **kwargs)
        return decorated
    return decorator
