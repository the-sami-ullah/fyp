import os
from flask import Flask, send_from_directory
from flask_cors import CORS

from app.config import Config
from app.database import init_indexes, close_db
from app.utils.error_handler import register_error_handlers
from app.utils.json_encoder import CustomJSONProvider
from app.routes import auth, public, predict, synthetic, exercise, admin, image, report

def create_app():
    """Create and configure the Flask app."""
    app = Flask(__name__, static_folder=None)
    app.config.from_object(Config)

    # Set custom JSON provider
    app.json = CustomJSONProvider(app)

    # CORS – allow requests from the frontend origin
    CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True)
    
    # Allow serving uploaded files directly
    @app.route('/uploads/<path:filename>')
    def serve_upload(filename):
        return send_from_directory(os.path.join(app.root_path, '..', app.config['UPLOAD_FOLDER']), filename)

    # Register blueprints with feature-centric endpoints
    from app.routes import auth, public, predict, synthetic, exercise, admin, image, report, patient, staff
    
    app.register_blueprint(auth.bp, url_prefix="/api/auth")
    app.register_blueprint(public.bp, url_prefix="/api")
    app.register_blueprint(predict.bp, url_prefix="/api/analysis")
    app.register_blueprint(synthetic.bp, url_prefix="/api/synthetic")
    app.register_blueprint(exercise.bp, url_prefix="/api/exercises")
    app.register_blueprint(admin.bp, url_prefix="/api/admin")
    app.register_blueprint(image.bp, url_prefix="/api")
    app.register_blueprint(report.bp, url_prefix="/api/report")
    app.register_blueprint(patient.bp, url_prefix="/api/patient")
    app.register_blueprint(staff.bp, url_prefix="/api")

    # Global error handling
    register_error_handlers(app)

    return app
