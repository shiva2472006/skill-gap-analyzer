import re
from typing import List

SKILL_LIST = [
    "python", "java", "c++", "javascript",
    "django", "flask", "react", "node",
    "machine learning", "deep learning", "nlp",
    "sql", "mysql", "postgresql", "mongodb",
    "aws", "azure", "docker", "kubernetes",
    "data analysis", "pandas", "numpy"
]

def normalize_text(text: str) -> str:
    text = text.lower()
    text = re.sub(r'[^a-z0-9\s]', ' ', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def extract_skills(text: str) -> List[str]:
    normalized_text = normalize_text(text)
    extracted = []

    for skill in SKILL_LIST:
        if skill in normalized_text:
            extracted.append(skill)

    return sorted(list(set(extracted)))