from app import create_app
from flask_jwt_extended import create_access_token
import json

app = create_app()
with app.app_context():
    # Simulate a psychologist login
    # From earlier check, psychologist ID is 4b56e0e4-5b79-4035-84e5-72f45866a8d2
    token = create_access_token(identity='4b56e0e4-5b79-4035-84e5-72f45866a8d2', additional_claims={'role': 'psikolog'})
    
    client = app.test_client()
    headers = {'Authorization': f'Bearer {token}'}
    
    print("Testing GET /api/psikolog/bookings...")
    response = client.get('/api/psikolog/bookings', headers=headers)
    print(f"Status Code: {response.status_code}")
    if response.status_code == 200:
        data = response.get_json()
        print(f"Found {len(data)} bookings")
        if data:
            print(f"First booking: {json.dumps(data[0], indent=2)}")
    else:
        print(f"Error Response: {response.get_data(as_text=True)}")
