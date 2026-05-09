import base64
from openai import AsyncOpenAI
from app.core.config import settings

_client: AsyncOpenAI | None = None

def get_client() -> AsyncOpenAI:
    global _client
    if _client is None:
        _client = AsyncOpenAI(api_key=settings.openai_api_key)
    return _client

ANALYZE_PHOTO_PROMPT = """Ты — нутрициолог. Посмотри на фото блюда и определи:
1. Название блюда (на русском)
2. Примерный вес порции в граммах
3. КБЖУ на эту порцию: калории, белок, жиры, углеводы

Отвечай ТОЛЬКО в JSON:
{"food_name": "...", "amount_g": 0, "calories": 0, "protein_g": 0, "fat_g": 0, "carbs_g": 0, "confidence": 0.0}"""


DEMO_MODE = True  # Убрать когда пополнишь OpenAI баланс

DEMO_RESPONSES = [
    {"food_name": "Боул с лососем и овощами", "amount_g": 350, "calories": 420, "protein_g": 32, "fat_g": 18, "carbs_g": 28, "confidence": 0.91},
    {"food_name": "Гречка с куриной грудкой", "amount_g": 300, "calories": 385, "protein_g": 38, "fat_g": 7, "carbs_g": 42, "confidence": 0.88},
    {"food_name": "Творог с фруктами", "amount_g": 200, "calories": 210, "protein_g": 28, "fat_g": 5, "carbs_g": 18, "confidence": 0.85},
]

async def analyze_food_photo(image_bytes: bytes) -> dict:
    if DEMO_MODE:
        import hashlib, json
        idx = int(hashlib.md5(image_bytes[:64]).hexdigest(), 16) % len(DEMO_RESPONSES)
        return {**DEMO_RESPONSES[idx], "demo": True}

    image_b64 = base64.b64encode(image_bytes).decode()
    response = await get_client().chat.completions.create(
        model="gpt-4o",
        messages=[
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": ANALYZE_PHOTO_PROMPT},
                    {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{image_b64}"}},
                ],
            }
        ],
        max_tokens=300,
        response_format={"type": "json_object"},
    )
    import json
    return json.loads(response.choices[0].message.content)


async def transcribe_voice(audio_bytes: bytes) -> str:
    import io
    audio_file = io.BytesIO(audio_bytes)
    audio_file.name = "voice.m4a"

    transcript = await get_client().audio.transcriptions.create(
        model="whisper-1",
        file=audio_file,
        language="ru",
    )
    return transcript.text
