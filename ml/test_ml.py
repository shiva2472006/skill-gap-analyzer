from skill_extractor import extract_skills
from skill_matcher import match_skills
from scoring import calculate_match_score
from scoring import calculate_match_score, calculate_readiness_score
from scoring import compare_claimed_vs_performance

resume_text = """
Experienced Python developer with Django and AWS.
Worked on SQL and Machine Learning.
"""

job_text = """
Looking for Python developer with AWS, Docker,
Machine Learning and Kubernetes.
"""

resume_skills = extract_skills(resume_text)
job_skills = extract_skills(job_text)

match_result = match_skills(resume_skills, job_skills)

match_score = calculate_match_score(
    match_result["matched_skills"],
    job_skills
)

print("Resume Skills:", resume_skills)
print("Job Skills:", job_skills)
print("Matched Skills:", match_result["matched_skills"])
print("Missing Skills:", match_result["missing_skills"])
print("Match Score:", match_score)

test_score = 70  # mock test result

readiness_score = calculate_readiness_score(match_score, test_score)

print("Test Score:", test_score)
print("Readiness Score:", readiness_score)

test_results = {
    "python": 40,
    "aws": 75,
    "django": 30
}

feedback = compare_claimed_vs_performance(resume_skills, test_results)

print("Feedback:", feedback)

from skill_extractor import extract_skills
from skill_matcher import match_skills
from scoring import (
    calculate_match_score,
    calculate_readiness_score,
    compare_claimed_vs_performance,
    build_analyze_response,
    build_evaluate_response
)

# Mock resume and job
resume_text = """
Experienced Python developer with Django and AWS.
Worked on SQL and Machine Learning.
"""

job_text = """
Looking for Python developer with AWS, Docker,
Machine Learning and Kubernetes.
"""

# Extraction
resume_skills = extract_skills(resume_text)
job_skills = extract_skills(job_text)

# Matching
match_result = match_skills(resume_skills, job_skills)

# Scoring
match_score = calculate_match_score(
    match_result["matched_skills"],
    job_skills
)

# Build analyze response
analyze_response = build_analyze_response(
    match_score,
    match_result["matched_skills"],
    match_result["missing_skills"]
)

print("ANALYZE RESPONSE:")
print(analyze_response)

# Mock test results
test_score = 70
test_results = {
    "python": 40,
    "aws": 75,
    "django": 30
}

# Readiness calculation
readiness_score = calculate_readiness_score(match_score, test_score)

# Feedback
feedback = compare_claimed_vs_performance(resume_skills, test_results)

# Build evaluate response
evaluate_response = build_evaluate_response(
    test_score,
    readiness_score,
    feedback
)

print("\nEVALUATE RESPONSE:")
print(evaluate_response)