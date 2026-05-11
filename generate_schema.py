import base64
import urllib.request
import json
import os

mermaid_code = """%%{init: {'theme': 'default', 'themeVariables': { 'primaryColor': '#E6F0FF', 'primaryBorderColor': '#1A56DB', 'lineColor': '#1A56DB', 'fontFamily': 'Arial'}}}%%
erDiagram
    USERS {
        ObjectId _id PK
        string name
        string email
        string password_hash
        string role
        int currentKlGrade
        int analysisCount
        datetime lastAnalysisAt
        datetime created_at
    }

    ANALYSES {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId patientId FK
        string uploadedByRole
        string imageUrl
        string modelName
        string predictedLabel
        int predictedClass
        float confidence
        int klGrade
        string findings
        array recommendations
        string status
        datetime createdAt
        ObjectId reviewedBy FK
        datetime reviewedAt
    }

    EXERCISES {
        ObjectId _id PK
        string normalizedKey
        string displayName
        int grade
        string driveFileId
        string videoUrl
        int duration
        boolean active
        datetime createdAt
        datetime updatedAt
    }

    EXERCISE_PLANS {
        ObjectId _id PK
        int grade
        string title
        boolean isActive
        array weeks
        datetime createdAt
        datetime updatedAt
    }

    PATIENT_EXERCISES {
        ObjectId _id PK
        ObjectId patient_id FK
        ObjectId exercise_id FK
        datetime scheduled_date
        string scheduled_time
        boolean completed
        datetime completed_at
    }

    PAIN_LOGS {
        ObjectId _id PK
        ObjectId patient_id FK
        datetime date
        int pain_level
        datetime created_at
    }

    BADGES {
        ObjectId _id PK
        string title
        string description
        string icon
    }

    PATIENT_BADGES {
        ObjectId _id PK
        ObjectId patient_id FK
        ObjectId badge_id FK
        datetime earned_at
    }

    IMAGES {
        ObjectId _id PK
        ObjectId userId FK
        string filename
        string file_url
        int size
        string mime_type
        datetime created_at
    }

    SYNTHETIC_IMAGES {
        ObjectId _id PK
        string url
        int kl_grade
        float fid_score
        ObjectId generated_by FK
    }

    MODELS {
        ObjectId _id PK
        string name
        string type
        string status
        float accuracy
    }

    USERS ||--o{ ANALYSES : "has"
    USERS ||--o{ PATIENT_EXERCISES : "performs"
    USERS ||--o{ PAIN_LOGS : "logs"
    USERS ||--o{ PATIENT_BADGES : "earns"
    USERS ||--o{ IMAGES : "uploads"
    USERS ||--o{ SYNTHETIC_IMAGES : "generates"
    
    EXERCISES ||--o{ PATIENT_EXERCISES : "assigned_as"
    BADGES ||--o{ PATIENT_BADGES : "awarded_as"
"""

encoded = base64.urlsafe_b64encode(mermaid_code.encode('utf-8')).decode('utf-8')
url = f"https://mermaid.ink/img/{encoded}"

output_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'OsteoX_Database_Schema.png'))

print("Fetching diagram from:", url)
try:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response, open(output_path, 'wb') as out_file:
        out_file.write(response.read())
    print(f"Downloaded successfully to {output_path}")
except Exception as e:
    print("Error:", e)
