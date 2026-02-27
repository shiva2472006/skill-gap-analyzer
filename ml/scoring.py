from typing import List

def calculate_match_score(matched_skills: List[str], job_skills: List[str]) -> int:
    """
    Calculate match percentage based on job skill requirements.
    """

    if not job_skills:
        return 0

    score = (len(matched_skills) / len(job_skills)) * 100

    return int(round(score)) 

def calculate_readiness_score(match_score: int, test_score: int) -> int:
    """
    Combine match score and test score to produce overall readiness score.

    Weight Distribution:
    - 60% Skill Match
    - 40% Test Performance
    """

    readiness = (0.6 * match_score) + (0.4 * test_score)

    return int(round(readiness))  

from typing import Dict, List

def compare_claimed_vs_performance(
    resume_skills: List[str],
    test_results: Dict[str, int],
    threshold: int = 50
) -> List[str]:
    """
    Compare claimed skills with test performance.
    If performance is below threshold, generate feedback.
    """

    feedback = []

    for skill in resume_skills:
        if skill in test_results:
            score = test_results[skill]

            if score < threshold:
                feedback.append(
                    f"You claimed {skill} but scored only {score}%. Consider improving this skill."
                )

    return feedback

def build_analyze_response(match_score: int, matched_skills: list, missing_skills: list) -> dict:
    """
    Build response for /analyze endpoint.
    Must match backend API format strictly.
    """
    return {
        "match_score": match_score,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills
    }

def build_evaluate_response(test_score: int, readiness_score: int, feedback: list) -> dict:
    """
    Build response for /evaluate endpoint.
    Must match backend API format strictly.
    """
    return {
        "score": test_score,
        "readiness_score": readiness_score,
        "feedback": feedback
    }

