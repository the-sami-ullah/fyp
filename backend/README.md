# OsteoX Backend

This is the Flask backend for the OsteoX FYP project, powered by MongoDB Atlas.

## 🚀 Setup Instructions

### 1. Install Dependencies
Open your terminal in this `backend` directory and install the requirements:
```bash
pip install -r requirements.txt
```

### 2. Configure Environment Variables & MongoDB
You need to connect this backend to your free tier MongoDB Atlas account.
1. Make a copy of `.env.example` and rename it to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open the `.env` file in your editor.
3. Replace the `MONGO_URI` value with your actual connection string from MongoDB Atlas. 
   - It will look something like this: `mongodb+srv://<your_db_username>:<your_db_password>@cluster0.abcde.mongodb.net/osteox?retryWrites=true&w=majority`
   - Make sure you replace `<your_db_username>` and `<your_db_password>` with your actual database user credentials!

### 3. Seed the Database
Before running the backend, let's inject the initial demo data (Patient, Doctor, Researcher accounts, and exercises).
Run the seed script:
```bash
python scripts/seed_db.py
```

### 4. Run the Backend
Start the Flask server:
```bash
python run.py
```
The server will start running on `http://localhost:8080`.

## 🔗 Connecting to the Frontend
To connect the frontend to this new backend:
1. In your `frontend/` folder, open `.env.development` (or create an `.env` file if it doesn't exist).
2. Ensure you have the following line so the frontend points to the backend:
   ```
   REACT_APP_API_URL=http://localhost:8080/api
   ```
3. By default, your frontend API services (like `authApi.ts`) have `USE_MOCK_API = true;` at the top of the files. You need to open those files (`src/api/authApi.ts`, `src/api/predictionApi.ts`, etc.) and change it to `const USE_MOCK_API = false;` to send real requests to this Flask backend!

## ✅ Testing the API
You can test the APIs via the frontend directly by:
1. Navigating to `http://localhost:3000/login`
2. Using the seeded credentials (e.g., `patient@osteox.com` / `Patient@123` with the Patient role).
3. Attempting to upload an X-ray or viewing your dashboard!
