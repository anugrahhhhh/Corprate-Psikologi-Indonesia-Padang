#!/usr/bin/env python
import sys

try:
    from app.services.screening_service import ScreeningService
    from app.constants import SCREENING_INSTRUMENTS
    print("[OK] All imports successful")
    print(f"[OK] Available instruments: {list(SCREENING_INSTRUMENTS.keys())}")
    sys.exit(0)
except ImportError as e:
    print(f"[ERROR] Import error: {e}")
    sys.exit(1)
except Exception as e:
    print(f"[ERROR] Error: {e}")
    sys.exit(1)
