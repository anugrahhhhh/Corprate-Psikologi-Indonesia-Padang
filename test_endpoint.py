import requests
import json

BASE_URL = "http://localhost:5000/api"

try:
    login_res = requests.post(f"{BASE_URL}/auth/login", json={
        "username": "psikolog1",
        "password": "psikolog123"
    })
    
    print("Login Response Status:", login_res.status_code)
    print("Login Response:", login_res.json())
    
    if login_res.status_code == 200:
        token = login_res.json().get('access_token')
        print(f"\nToken: {token[:20]}...")
        
        headers = {"Authorization": f"Bearer {token}"}
        
        services_res = requests.get(f"{BASE_URL}/psikolog/services", headers=headers)
        print("\nServices Response Status:", services_res.status_code)
        print("Services Response:", services_res.json()[:1] if isinstance(services_res.json(), list) else services_res.json())
        
        schedules_res = requests.get(f"{BASE_URL}/psikolog/schedules", headers=headers)
        print("\nSchedules Response Status:", schedules_res.status_code)
        print("Schedules Response:", schedules_res.json())

except Exception as e:
    print(f"Error: {e}")
