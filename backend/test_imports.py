#!/usr/bin/env python
import sys
print("Testing model imports...")

try:
    from app.models.screening import (
        Screening, ScreeningQuestion, ScreeningOption,
        ScreeningInterpretation, ScreeningResult
    )
    print("OK: screening models imported")
except Exception as e:
    print(f"ERROR: screening models failed: {e}")
    sys.exit(1)

try:
    from app import create_app
    app = create_app()
    print("OK: Flask app created")
    
    with app.app_context():
        from app.extensions import db
        print("OK: Database initialized")
        
except Exception as e:
    print(f"ERROR: App creation failed: {e}")
    import traceback
    traceback.print_exc()
    sys.exit(1)

print("\nOK: All imports successful!")
