import requests
import json

base = "http://localhost:5000/api"

login = requests.post(f"{base}/auth/login", json={"username": "psikolog1", "password": "psikolog123"})
print(f"Login: {login.status_code}")

if login.status_code == 200:
    token = login.json()['access_token']
    headers = {"Authorization": f"Bearer {token}"}
    
    services = requests.get(f"{base}/services").json()
    print(f"\nServices: {len(services)}")
    
    if services:
        service = services[0]
        print(f"Selected: {service['name']}")
        
        schedules = requests.get(f"{base}/services/{service['id']}/schedules").json()
        print(f"Schedules for this service: {len(schedules)}")
        
        if schedules:
            schedule = schedules[0]
            print(f"Selected schedule: {schedule['specific_date']} {schedule['start_time']}")
            
            booking_data = {
                "service_id": service['id'],
                "schedule_id": schedule['id']
            }
            print(f"\nBooking request: {json.dumps(booking_data, indent=2)}")
            
            booking = requests.post(f"{base}/bookings", 
                                   json=booking_data,
                                   headers=headers)
            print(f"\nBooking response: {booking.status_code}")
            print(f"Response: {booking.json()}")
