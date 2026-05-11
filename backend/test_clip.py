import requests
import base64

API_URL = "https://api-inference.huggingface.co/models/google/vit-base-patch16-224"

def validate(image_path):
    with open(image_path, "rb") as f:
        data = f.read()
    
    response = requests.post(API_URL, headers={}, data=data)
    print(response.status_code)
    print(response.json())

validate('dummy.jpg')
