from flask import Blueprint, request, jsonify
from services.test_service import generate_mock_test

generate_test_bp = Blueprint('generate_test', __name__)

@generate_test_bp.route('/generate-test', methods=['POST'])
def generate_test():
    data = request.get_json()

    result = generate_mock_test(data)

    return jsonify(result)