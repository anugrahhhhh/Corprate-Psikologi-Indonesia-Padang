
import sys
import os
sys.path.append('.')
from app import create_app
from app.routes.booking_routes import get_service_schedules
from flask import Flask, request
import json

app = create_app()
with app.app_context():
    service_id = "003bb45f-fbb3-4c56-a0c6-3b5e213ee365"
    target_date = "2026-02-26"
    
    # Mocking request object
    with app.test_request_context(f"/?date={target_date}"):
        response, status_code = get_service_schedules(service_id)
        print(f"Status: {status_code}")
        data = response.get_json()
        print(f"Result: {json.dumps(data, indent=2)}")
