import requests

base = "http://localhost:5000/api"

print("1. GET /services")
r = requests.get(f"{base}/services")
print(f"   Status: {r.status_code}, Count: {len(r.json())}")

print("\n2. GET /psychologists")
r = requests.get(f"{base}/psychologists")
print(f"   Status: {r.status_code}, Count: {len(r.json())}")
if r.json():
    print(f"   Sample: {r.json()[0]}")

if len(r.json()) > 0:
    service_id = requests.get(f"{base}/services").json()[0]['id']
    print(f"\n3. GET /psychologists?service_id={service_id}")
    r = requests.get(f"{base}/psychologists?service_id={service_id}")
    print(f"   Status: {r.status_code}, Count: {len(r.json())}")
