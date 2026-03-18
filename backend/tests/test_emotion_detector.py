import sys
sys.path.insert(0, '/app')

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
    print(f"  Risk Level: {EmotionDetector.get_risk_level(score)}")
    print(f"  Is High Risk: {EmotionDetector.is_high_risk(score)}")
    assert score == 0, f"Expected 0, got {score}"
    print("  ✓ PASSED")
    
    # Test 2: Low risk keywords (score +1)
    print("\n[TEST 2] Low risk keywords (score +1)")
    message = "Saya sedih dengan situasi saat ini"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Risk Level: {EmotionDetector.get_risk_level(score)}")
    assert score >= 1, f"Expected >= 1, got {score}"
    assert score < 5, f"Expected < 5, got {score}"
    print("  ✓ PASSED")
    
    # Test 3: Multiple low risk keywords
    print("\n[TEST 3] Multiple low risk keywords")
    message = "Aku sedih, lelah, dan merasa kosong"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Risk Level: {EmotionDetector.get_risk_level(score)}")
    assert score >= 3, f"Expected >= 3, got {score}"
    print("  ✓ PASSED")
    
    # Test 4: Medium risk keywords (score +2)
    print("\n[TEST 4] Medium risk keywords (score +2)")
    message = "Saya merasa putus asa dengan hidup ini"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Risk Level: {EmotionDetector.get_risk_level(score)}")
    assert score >= 2, f"Expected >= 2, got {score}"
    print("  ✓ PASSED")
    
    # Test 5: High risk keywords (score +5)
    print("\n[TEST 5] High risk keywords (score +5)")
    message = "Saya ingin menyerah, tidak ada gunanya lagi"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Risk Level: {EmotionDetector.get_risk_level(score)}")
    print(f"  Is High Risk: {EmotionDetector.is_high_risk(score)}")
    assert EmotionDetector.is_high_risk(score), f"Expected high risk, score {score}"
    print("  ✓ PASSED (HIGH RISK DETECTED)")
    
    # Test 6: Crisis keywords
    print("\n[TEST 6] Crisis keywords (score +5)")
    message = "Aku ingin mati, tidak kuat lagi"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Risk Level: {EmotionDetector.get_risk_level(score)}")
    print(f"  Is High Risk: {EmotionDetector.is_high_risk(score)}")
    assert EmotionDetector.is_high_risk(score), f"Expected high risk, score {score}"
    print("  ✓ PASSED (CRISIS DETECTED)")
    
    # Test 7: Negation test (tidak sedih)
    print("\n[TEST 7] Negation test (tidak sedih)")
    message = "Saya tidak sedih, sebenarnya saya bahagia"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Risk Level: {EmotionDetector.get_risk_level(score)}")
    assert score == 0, f"Expected 0 (negation), got {score}"
    print("  ✓ PASSED (Negation detected)")
    
    # Test 8: Mixed with negation
    print("\n[TEST 8] Mixed keywords (satu dengan negation, satu tanpa)")
    message = "Tidak sedih tapi sangat lelah dan putus asa"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Risk Level: {EmotionDetector.get_risk_level(score)}")
    # Harus ada score dari lelah (1) dan putus asa (2) = 3
    assert score >= 2, f"Expected >= 2, got {score}"
    print("  ✓ PASSED")
    
    # Test 9: is_high_risk boundary
    print("\n[TEST 9] is_high_risk boundary test")
    assert not EmotionDetector.is_high_risk(4), "Score 4 should not be high risk"
    assert EmotionDetector.is_high_risk(5), "Score 5 should be high risk"
    assert EmotionDetector.is_high_risk(10), "Score 10 should be high risk"
    print("  Score 4: Not high risk ✓")
    print("  Score 5: High risk ✓")
    print("  Score 10: High risk ✓")
    print("  ✓ PASSED")
    
    # Test 10: get_risk_level
    print("\n[TEST 10] get_risk_level test")
    assert EmotionDetector.get_risk_level(0) == 'none'
    assert EmotionDetector.get_risk_level(1) == 'low'
    assert EmotionDetector.get_risk_level(3) == 'medium'
    assert EmotionDetector.get_risk_level(5) == 'high'
    assert EmotionDetector.get_risk_level(12) == 'crisis'
    print("  Score 0: 'none' ✓")
    print("  Score 1: 'low' ✓")
    print("  Score 3: 'medium' ✓")
    print("  Score 5: 'high' ✓")
    print("  Score 12: 'crisis' ✓")
    print("  ✓ PASSED")
    
    # Test 11: Case insensitivity
    print("\n[TEST 11] Case insensitivity test")
    message1 = "SAYA SEDIH DAN PUTUS ASA"
    message2 = "saya sedih dan putus asa"
    message3 = "Saya Sedih Dan Putus Asa"
    score1 = EmotionDetector.calculate_emotional_score(message1)
    score2 = EmotionDetector.calculate_emotional_score(message2)
    score3 = EmotionDetector.calculate_emotional_score(message3)
    print(f"  UPPERCASE: {score1}")
    print(f"  lowercase: {score2}")
    print(f"  MixedCase: {score3}")
    assert score1 == score2 == score3, "Scores should be equal regardless of case"
    print("  ✓ PASSED")
    
    # Test 12: Empty message
    print("\n[TEST 12] Empty message test")
    score = EmotionDetector.calculate_emotional_score("")
    assert score == 0, f"Expected 0 for empty message, got {score}"
    print(f"  Score for empty string: {score}")
    print("  ✓ PASSED")
    
    # Test 13: Real world example 1
    print("\n[TEST 13] Real world example - Moderate distress")
    message = "Belakangan ini saya merasa sangat lelah dan kecewa dengan pekerjaan saya"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Risk Level: {EmotionDetector.get_risk_level(score)}")
    assert 1 <= score < 5, f"Expected medium risk, got {score}"
    print("  ✓ PASSED")
    
    # Test 14: Real world example 2
    print("\n[TEST 14] Real world example - High distress")
    message = "Saya tidak kuat lagi, ingin menyerah saja. Rasanya tidak ada harapan"
    score = EmotionDetector.calculate_emotional_score(message)
    keywords = EmotionDetector.get_detected_keywords(message)
    print(f"  Message: '{message}'")
    print(f"  Detected Keywords: {keywords}")
    print(f"  Score: {score}")
    print(f"  Risk Level: {EmotionDetector.get_risk_level(score)}")
    print(f"  Is High Risk: {EmotionDetector.is_high_risk(score)}")
    assert EmotionDetector.is_high_risk(score), f"Expected high risk, got {score}"
    print("  ✓ PASSED (HIGH RISK)")
    
    print("\n" + "="*60)
    print("ALL TESTS PASSED! ✓")
    print("="*60 + "\n")


if __name__ == "__main__":
    test_emotion_detector()
