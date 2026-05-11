"""
Payload validation decorators using Marshmallow.
"""
from flask import request, jsonify, g
from marshmallow import Schema, fields, validate, ValidationError, validates_schema

def validate_schema(schema_cls):
    """Decorator that validates JSON payload against a Marshmallow schema."""
    def decorator(fn):
        def wrapper(*args, **kwargs):
            json_data = request.get_json(silent=True) or {}
            try:
                data = schema_cls().load(json_data)
            except ValidationError as err:
                return jsonify({"error": "Invalid payload", "details": err.messages}), 400
            # Attach validated data for the view function
            g.validated_data = data
            return fn(*args, **kwargs)
        wrapper.__name__ = fn.__name__
        return wrapper
    return decorator

class RegisterSchema(Schema):
    name = fields.Str(required=True, validate=validate.Length(min=2, max=64))
    email = fields.Email(required=True)
    password = fields.Str(required=True, validate=validate.Length(min=6, max=128))
    confirmPassword = fields.Str(required=False)
    role = fields.Str(required=True, validate=validate.OneOf(['Patient', 'Clinician', 'Researcher', 'Admin']))

    @validates_schema
    def check_passwords(self, data, **kwargs):
        if 'confirmPassword' in data and data.get('password') != data.get('confirmPassword'):
            raise ValidationError("Password and confirmPassword do not match", field_name='confirmPassword')
