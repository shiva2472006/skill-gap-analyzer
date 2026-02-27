from flask import Flask
from flask_cors import CORS

# Import route blueprints
from routes.analyze import analyze_bp
from routes.generate_test import generate_test_bp
from routes.evaluate import evaluate_bp

def create_app():
    app = Flask(__name__)
    CORS(app)

    # Register blueprints
    app.register_blueprint(analyze_bp)
    app.register_blueprint(generate_test_bp)
    app.register_blueprint(evaluate_bp)

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, port=5001)