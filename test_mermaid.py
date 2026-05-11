import base64
import urllib.request
import json

mermaid_code = """
erDiagram
    USERS {
        ObjectId _id PK
        string name
        string email
        string password_hash
        string role
        int currentKlGrade
    }
"""

encoded = base64.urlsafe_b64encode(mermaid_code.encode('utf-8')).decode('utf-8')
url = f"https://mermaid.ink/img/{encoded}?type=png"

print(url)
try:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response, open('test_mermaid.png', 'wb') as out_file:
        out_file.write(response.read())
    print("Downloaded successfully!")
except Exception as e:
    print("Error:", e)
