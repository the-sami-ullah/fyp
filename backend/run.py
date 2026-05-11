import os
from app import create_app
from app.database import init_indexes

app = create_app()

if __name__ == "__main__":
    # Ensure indexes are created before starting
    with app.app_context():
        init_indexes()
        
    port = int(os.getenv("PORT", 8080))
    app.run(host="0.0.0.0", port=port, debug=True)
