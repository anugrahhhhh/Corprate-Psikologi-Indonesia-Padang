import requests

r = requests.get('http://localhost:5000/api/psikolog/services')
print(f"Status: {r.status_code}")
print(f"Response: {r.text}")
