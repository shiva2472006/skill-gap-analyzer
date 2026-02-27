def analyze_resume(data):
    """
    Mock resume analyzer.
    Returns STRICT required format.
    """

    # Mock skills for now
    required_skills = ["Python", "SQL", "Machine Learning"]
    user_skills = data.get("skills", [])

    matched_skills = [skill for skill in user_skills if skill in required_skills]
    missing_skills = [skill for skill in required_skills if skill not in user_skills]

    match_score = int((len(matched_skills) / len(required_skills)) * 100)

    return {
        "match_score": match_score,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills
    }