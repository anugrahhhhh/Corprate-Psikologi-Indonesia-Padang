import requests
import jwt as pyjwt
r = requests.post('http://localhost:5000/api/auth/login', json={'username': 'psikolog1', 'password': 'psikolog123'})
print(f"Login: {r.status_code}")
if r.status_code == 200:
    token = r.json()['access_token']
    user_data = r.json()['user']
    print(f"User ID from login: {user_data.get('id')}")
    
    try:
        decoded = pyjwt.decode(token, options={"verify_signature": False})
        print(f"User ID from JWT: {decoded.get('sub')}")
    except:
        pass
    
    r1 = requests.get('http://localhost:5000/api/psikolog/services', headers={'Authorization': f'Bearer {token}'})
    print(f"\nServices: {r1.status_code}")
    print(f"Count: {len(r1.json())}")
    if r1.json():
        print(f"Sample: {r1.json()[0]}")
    
    r2 = requests.get('http://localhost:5000/api/psikolog/schedules', headers={'Authorization': f'Bearer {token}'})
    print(f"\nSchedules: {r2.status_code}")
    print(f"Count: {len(r2.json())}")
    if r2.json():
        print(f"Sample: {r2.json()[0]}")
    else:
        print("No schedules returned")
else:
    print(f"Error: {r.json()}")
