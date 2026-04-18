import sys
import os

# Add the backend directory to sys.path
backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from app.services.emotion_detector import EmotionDetector


def test_emotion_detector():
    """Test EmotionDetector functionality"""
    
    print("\n" + "="*60)
    print("EMOTION DETECTOR TEST SUITE")
    print("="*60)
    
    # Test 1: No emotional keywords
    print("\n[TEST 1] No emotional keywords")
    message = "Halo, bagaimana cara membuat website?"
    score = EmotionDetector.calculate_emotional_score(message)
    print(f"  Message: '{message}'")
    print(f"  Score: {score}")
    print(f"  Curhat Level: {EmotionDetector.get_curhat_level(score)}")
    print(f"  Is High Risk: {EmotionDetector.is_high_risk(score)}")
    assert score == 0, f"Expected 0, got {score}"
    assert EmotionDetector.get_curhat_level(score) == 'none'
    print("  PASSED")
    
    # Test 2: Low risk keywords (score +1)
    print("\n[TEST 2] Low risk keywords (score +1)")
    message = "Saya sedih dengan situasi saat ini"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Curhat Level: {EmotionDetector.get_curhat_level(score)}")
    assert score == 1, f"Expected 1, got {score}"
    assert EmotionDetector.get_curhat_level(score) == 'ringan'
    print("  PASSED")
    
    # Test 3: Multiple low risk keywords (should still be 1 because only 1 score per level)
    print("\n[TEST 3] Multiple low risk keywords (1 score per level)")
    message = "Aku sedih, lelah, dan merasa hampa"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Curhat Level: {EmotionDetector.get_curhat_level(score)}")
    assert score == 1, f"Expected 1 (max for level 1), got {score}"
    assert EmotionDetector.get_curhat_level(score) == 'ringan'
    print("  PASSED")
    
    # Test 4: Medium risk keywords (score +4)
    print("\n[TEST 4] Medium risk keywords (score +4)")
    message = "Saya merasa stres dengan hidup ini"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Curhat Level: {EmotionDetector.get_curhat_level(score)}")
    assert score == 4, f"Expected 4, got {score}"
    assert EmotionDetector.get_curhat_level(score) == 'sedang'
    print("  PASSED")

    # Test 5: The "stres dan overthinking" scenario (4 + 4 -> 4)
    # Should be 4 now because only 1 score per level
    print("\n[TEST 5] Stress + Overthinking (4+4 -> 4)")
    message = "aku stres dan overthinking banget"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Curhat Level: {EmotionDetector.get_curhat_level(score)}")
    print(f"  Is High Risk: {EmotionDetector.is_high_risk(score)}")
    assert score == 4, f"Expected 4, got {score}"
    assert EmotionDetector.get_curhat_level(score) == 'sedang'
    assert not EmotionDetector.is_high_risk(score), "Score 4 should not be high risk"
    print("  PASSED (STAYED AT SEDANG LEVEL)")
    
    # Test 6: High risk keywords (score +10)
    print("\n[TEST 6] High risk keywords (score +10)")
    message = "Saya ingin menyerah, tidak ada gunanya lagi"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Curhat Level: {EmotionDetector.get_curhat_level(score)}")
    print(f"  Is High Risk: {EmotionDetector.is_high_risk(score)}")
    assert score == 10, f"Expected 10, got {score}"
    assert EmotionDetector.is_high_risk(score)
    assert EmotionDetector.get_curhat_level(score) == 'berat'
    print("  PASSED (HIGH RISK DETECTED)")
    
    # Test 7: Crisis keywords (score +10)
    print("\n[TEST 7] Crisis keywords (score +10)")
    message = "Aku ingin mati, tidak kuat lagi"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Curhat Level: {EmotionDetector.get_curhat_level(score)}")
    print(f"  Is High Risk: {EmotionDetector.is_high_risk(score)}")
    assert score == 10, f"Expected 10, got {score}"
    assert EmotionDetector.is_high_risk(score)
    assert EmotionDetector.get_curhat_level(score) == 'berat'
    print("  PASSED (CRISIS DETECTED)")

    # Test 8: Combination of levels (max(1, 4) = 4)
    print("\n[TEST 8] Combination of levels (Level 1 + Level 2)")
    message = "Saya sedang sedih dan merasa stres sekali"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Curhat Level: {EmotionDetector.get_curhat_level(score)}")
    assert score == 4, f"Expected 4 (max of 1 and 4), got {score}"
    assert EmotionDetector.get_curhat_level(score) == 'sedang'
    print("  PASSED")
    
    # Test 9: Negation test (tidak sedih)
    print("\n[TEST 9] Negation test (tidak sedih)")
    message = "Saya tidak sedih, sebenarnya saya bahagia"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Curhat Level: {EmotionDetector.get_curhat_level(score)}")
    assert score == 0, f"Expected 0 (negation), got {score}"
    print("  PASSED (Negation detected)")
    
    # Test 10: Mixed with negation
    print("\n[TEST 10] Mixed keywords (satu dengan negation, satu tanpa)")
    message = "Tidak sedih tapi sangat lelah dan putus asa"
    # sedih negated (0), lelah (1), putus asa (10) -> max(1, 10) = 10
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Curhat Level: {EmotionDetector.get_curhat_level(score)}")
    assert score == 10, f"Expected 10 (max of 1 and 10), got {score}"
    assert EmotionDetector.get_curhat_level(score) == 'berat'
    print("  PASSED")
    
    # Test 11: is_high_risk boundary test
    print("\n[TEST 11] is_high_risk boundary test")
    assert not EmotionDetector.is_high_risk(9), "Score 9 should not be high risk"
    assert EmotionDetector.is_high_risk(10), "Score 10 should be high risk"
    assert EmotionDetector.is_high_risk(14), "Score 14 should be high risk"
    print("  Score 9: Not high risk")
    print("  Score 10: High risk")
    print("  Score 14: High risk")
    print("  PASSED")
    
    # Test 12: get_curhat_level test
    print("\n[TEST 12] get_curhat_level test")
    assert EmotionDetector.get_curhat_level(0) == 'none'
    assert EmotionDetector.get_curhat_level(1) == 'ringan'
    assert EmotionDetector.get_curhat_level(2) == 'ringan'
    assert EmotionDetector.get_curhat_level(4) == 'sedang'
    assert EmotionDetector.get_curhat_level(9) == 'sedang'
    assert EmotionDetector.get_curhat_level(10) == 'berat'
    assert EmotionDetector.get_curhat_level(15) == 'berat'
    print("  Score 0: 'none'")
    print("  Score 1: 'ringan'")
    print("  Score 4: 'sedang'")
    print("  Score 10: 'berat'")
    print("  PASSED")
    
    # Test 13: Case insensitivity test
    print("\n[TEST 13] Case insensitivity test")
    message1 = "SAYA SEDIH DAN PUTUS ASA"
    message2 = "saya sedih dan putus asa"
    message3 = "Saya Sedih Dan Putus Asa"
    score1 = EmotionDetector.calculate_emotional_score(message1)
    score2 = EmotionDetector.calculate_emotional_score(message2)
    score3 = EmotionDetector.calculate_emotional_score(message3)
    print(f"  UPPERCASE: {score1}")
    print(f"  lowercase: {score2}")
    print(f"  MixedCase: {score3}")
    assert score1 == score2 == score3 == 10, "Scores should be equal and 10"
    print("  PASSED")
    
    # Test 14: Empty message
    print("\n[TEST 14] Empty message test")
    score = EmotionDetector.calculate_emotional_score("")
    assert score == 0, f"Expected 0 for empty message, got {score}"
    print(f"  Score for empty string: {score}")
    print("  PASSED")
    
    # Test 15: Real world example 1
    print("\n[TEST 15] Real world example - Moderate distress")
    message = "Belakangan ini saya merasa sangat lelah dan kecewa dengan pekerjaan saya"
    # lelah (1), kecewa (already matched level 1) -> Score 1
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Curhat Level: {EmotionDetector.get_curhat_level(score)}")
    assert score == 1, f"Expected 1, got {score}"
    print("  PASSED")
    
    # Test 16: Real world example 2
    print("\n[TEST 16] Real world example - High distress")
    message = "Saya tidak kuat lagi, ingin menyerah saja. Rasanya tidak ada harapan"
    # ingin menyerah (10) -> Score 10
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Curhat Level: {EmotionDetector.get_curhat_level(score)}")
    print(f"  Is High Risk: {EmotionDetector.is_high_risk(score)}")
    assert score == 10, f"Expected 10, got {score}"
    assert EmotionDetector.is_high_risk(score)
    print("  PASSED (HIGH RISK)")
    
    # Test 17: Bingung (Level 1)
    print("\n[TEST 17] Bingung keyword (Level 1)")
    message = "Astri, aku bingung harus gimana"
    score = EmotionDetector.calculate_emotional_score(message)
    assert score == 1, f"Expected 1 for bingung, got {score}"
    print("  PASSED")

    print("\n" + "="*60)
    print("PASSED!")
    print("="*60 + "\n")


if __name__ == "__main__":
    test_emotion_detector()
