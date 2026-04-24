from groq import Groq
import os
import json
import re
from dotenv import load_dotenv   # ✅ ADD THIS

load_dotenv()   # ✅ ADD THIS (VERY IMPORTANT)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def clean_json_response(text):
    return re.sub(r"```json|```", "", text).strip()

def analyze_with_ai(resume_text, job_description):

    prompt = f"""
Return ONLY JSON:

{{
"match_score": number (0-100),
"matched_skills": [],
"missing_skills": []
}}

Resume:
{resume_text}

Job Description:
{job_description}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}]
    )

    text = response.choices[0].message.content

    cleaned = clean_json_response(text)   # ✅ FIX HERE

    try:
        return json.loads(cleaned)
    except:
        return {
            "match_score": 0,
            "matched_skills": [],
            "missing_skills": []
        }