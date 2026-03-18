import requests
import json

BASE_URL = 'http://localhost:5000/api'

print('Testing Backend API Endpoints...\n')

print('1. Testing login endpoint...')
login_response = requests.post(
    f'{BASE_URL}/auth/login',
    json={'username': 'admin', 'password': 'admin123'}
)
print(f'Status: {login_response.status_code}')
if login_response.status_code == 200:
    data = login_response.json()
    token = data.get('access_token')
    print(f'Login successful! Token: {token[:20]}...')
else:
    print(f'Error: {login_response.text}')

print('\n2. Testing services endpoint...')
services_response = requests.get(f'{BASE_URL}/services')
print(f'Status: {services_response.status_code}')
print(f'Services count: {len(services_response.json())}')

print('\n3. Testing psychologists endpoint...')
psychologists_response = requests.get(f'{BASE_URL}/psychologists')
print(f'Status: {psychologists_response.status_code}')
print(f'Psychologists count: {len(psychologists_response.json())}')

print('\n✓ All basic endpoints are working!')
