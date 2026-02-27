from typing import List, Dict

def match_skills(resume_skills: List[str], job_skills: List[str]) -> Dict:
    """
    Compare resume skills with job skills.
    Returns matched and missing skills.
    """

    # Normalize everything to lowercase
    resume_set = set([skill.lower() for skill in resume_skills])
    job_set = set([skill.lower() for skill in job_skills])

    matched = sorted(list(resume_set.intersection(job_set)))
    missing = sorted(list(job_set.difference(resume_set)))

    return {
        "matched_skills": matched,
        "missing_skills": missing
    }