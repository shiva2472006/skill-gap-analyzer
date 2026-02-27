from flask import Blueprint, request, jsonify
from services.ai_service import analyze_with_ai

analyze_bp = Blueprint('analyze', __name__)

@analyze_bp.route('/analyze', methods=['POST'])
def analyze():
    data = request.get_json()

    resume_text = data.get("resume_text", "")
    job_description = data.get("job_description", "")

    result = analyze_with_ai(resume_text, job_description)

    return jsonify(result)