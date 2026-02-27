from flask import Blueprint, request, jsonify
from services.evaluation_service import evaluate_mock_test

evaluate_bp = Blueprint('evaluate', __name__)

@evaluate_bp.route('/evaluate', methods=['POST'])
def evaluate():
    data = request.get_json()

    result = evaluate_mock_test(data)

    return jsonify(result)