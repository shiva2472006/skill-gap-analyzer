def evaluate_mock_test(data):
    """
    Mock evaluation logic.
    Returns STRICT required format.
    """

    # Simple mock scoring logic
    score = 60
    readiness_score = 70

    feedback = [
        "Good understanding of basics.",
        "Improve advanced concepts."
    ]

    return {
        "score": score,
        "readiness_score": readiness_score,
        "feedback": feedback
    }