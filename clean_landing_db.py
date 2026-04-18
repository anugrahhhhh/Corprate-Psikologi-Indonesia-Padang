import sqlite3
import os

db_path = os.path.join('backend', 'instance', 'app.db')
if not os.path.exists(db_path):
    print(f"Database not found at {db_path}")
    exit(1)

conn = sqlite3.connect(db_path)
cursor = conn.cursor()

# Check landing_services
print("Checking landing_services...")
cursor.execute("SELECT id, title FROM landing_services")
services = cursor.fetchall()
for s_id, title in services:
    if any(kw in title.lower() for kw in ['screening', 'tes kesehatan', 'phq', 'gad']):
        print(f"Deleting service: {title} ({s_id})")
        cursor.execute("DELETE FROM landing_services WHERE id = ?", (s_id,))

conn.commit()
conn.close()
print("Done.")
