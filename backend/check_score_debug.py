import sys
import os

# Add current directory to path
sys.path.append(os.getcwd())

from app.services.emotion_detector import EmotionDetector

messages = [
    "aku stres dan overthinking banget",
    "stres overthinking",
    "stres stress overthinking"
]

for msg in messages:
    score = EmotionDetector.calculate_emotional_score(msg)
    level = EmotionDetector.get_curhat_level(score)
    print(f"Message: '{msg}'")
    print(f"Score: {score}")
    print(f"Level: {level}")
    print("-" * 20)
