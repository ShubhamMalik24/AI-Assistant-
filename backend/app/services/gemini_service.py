import os
import json
import time
import re
from google import genai
from google.genai.errors import ServerError
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
def analyze_document(text):
    prompt = f"""
Analyze this document and return ONLY valid JSON in the following format:
{{
    "summary": "",
    "topics": [],
    "keywords": [],
    "important_points": []
}}
Document:
{text[:15000]}
"""
    retries = 3
    for attempt in range(retries):
        try:
            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt
            )
            raw_text = response.text.strip()
            # Remove markdown if Gemini returns ```json
            raw_text = raw_text.replace("```json", "")
            raw_text = raw_text.replace("```", "")
            raw_text = raw_text.strip()
            return json.loads(raw_text)
        except ServerError:
            print(f"Gemini overloaded, retry {attempt + 1}/{retries}")
            time.sleep(2 ** attempt)
        except json.JSONDecodeError:
            print("Invalid JSON returned by Gemini:")
            print(raw_text)
            raise Exception("Gemini returned invalid JSON.")
    raise Exception("Gemini failed after retries.")

def evaluate_submission(task_description: str, submission_text: str):
    prompt = f"""
You are an expert technical reviewer.

Task Description:
{task_description}

Student Submission:
{submission_text}

Return ONLY valid JSON in the following format:

{{
    "score": 0,
    "strengths": ["Point 1", "Point 2"],
    "weaknesses": ["Point 1", "Point 2"],
    "feedback": "Detailed feedback"
}}

Do not include markdown, explanations, or any extra text.
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    raw_text = response.text.strip()

    print("===== GEMINI RESPONSE =====")
    print(raw_text)
    print("===========================")
    # Remove markdown formatting
    raw_text = raw_text.replace("```json", "")
    raw_text = raw_text.replace("```", "")
    raw_text = raw_text.strip()
    try:
        return json.loads(raw_text)
    except json.JSONDecodeError:
        # Extract JSON object if Gemini added extra text
        match = re.search(r'\{.*\}', raw_text, re.DOTALL)
        if match:
            return json.loads(match.group())
        raise Exception(f"Invalid JSON returned by Gemini:\n{raw_text}")
def answer_question(question, context):
    prompt = f"""
Answer only from the given context.
Context:
{context}
Question:
{question}
"""
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )
    return response.text