# OsteoX Project Documentation

## Overview
OsteoX is a comprehensive AI-powered web application designed for the detection, analysis, and management of Knee Osteoarthritis (OA). The platform serves multiple roles including Patients, Clinicians, Researchers, and Administrators, providing tailored, highly responsive dashboards and functionalities for each. 

## Architecture
The project follows a modern client-server architecture:
- **Frontend**: Built with React, TypeScript, and Create React App (CRA). It uses React Router for navigation, Context API for state management (Authentication, Notifications), Axios for API communication, and `react-hot-toast` for user feedback. The UI is custom-built using responsive CSS (Grid, Flexbox, media queries).
- **Backend**: Built with Python and Flask. It provides RESTful APIs, handles authentication via JWT (`flask_jwt_extended`), and integrates with a MongoDB database using `pymongo`.
- **AI Integration**: Uses Hugging Face's Gradio Client to communicate with a deployed ResNet50 model (`jklhbib/osteo`) for predicting the Kellgren-Lawrence (KL) grade of knee X-rays.

## Key Features

### 1. AI-Powered X-ray Analysis
- **Upload**: Secure drag-and-drop interface for X-ray uploads.
- **Validation**: The system validates if the uploaded image is an X-ray using a heuristic (grayscale variance check) before sending it to the AI model.
- **Prediction**: The image is sent to the Hugging Face model which returns the KL Grade (0-4) and a confidence score.
- **Results & Recommendations**: Generates clinical recommendations based on the KL grade, displaying results on a detailed analysis page with comparative views.

### 2. Role-Based Dashboards
- **Patient Dashboard**: 
  - Fully dynamic dashboard reflecting real-time database values.
  - Displays current KL grade, exercise compliance, and pain level trends.
  - **Dynamic Calculations**: Pain level is calculated dynamically based on KL grade (KL4=100, KL3=80, KL2=60, KL1=40, KL0=0) and reduces relatively as the patient completes exercises. Exercise compliance is based on a 10-exercises-per-week target.
  - Weekly exercise plan with interactive completion tracking.
- **Clinician Dashboard**: 
  - Dynamic data fetching from the database.
  - **Pending Reviews**: Shows analyses awaiting review, strictly filtered to only show actual patients.
  - **Recent Activity**: Filtered to show only the logged-in clinician's recent uploads or reviews.
  - Modals for reviewing X-rays, messaging patients, and generating reports.
- **Researcher Dashboard**: 
  - Interface for synthetic data generation and model training.
  - Displays model performance metrics (FID, SSIM, Accuracy).
  - Experiment tracker and dataset export tools.
- **Admin Dashboard**: System metrics, user management, and audit logs.

### 3. Synthetic Data Generation (Researcher)
- **Synthetic Gallery**: A highly responsive grid displaying generated synthetic X-rays.
- **Real vs Synthetic**: Side-by-side comparison tools.
- **Generation Controls**: UI for selecting KL grade and generation parameters.
- *(Note: Backend generation is currently marked as "Coming Soon" via toast notifications).*

### 4. Exercise & Wellness Management
- Patients receive tailored exercise plans.
- The system tracks daily exercise completion in the `patient_exercises` MongoDB collection.
- Marking an exercise complete updates the database in real-time, recalculates compliance, and dynamically reduces the patient's pain level.

## Codebase Structure

### Backend (`/backend`)
- `run.py`: The entry point for the Flask application.
- `app/__init__.py`: App factory, configures CORS, and registers blueprints.
- `app/routes/`: Contains API endpoints grouped by feature (`auth.py`, `predict.py`, `image.py`, `patient.py`, `exercise.py`, `staff.py`, etc.).
- `app/services/`: Contains business logic.
  - `inference_service.py`: Handles communication with the Hugging Face model and image validation.
  - `analysis_service.py`: Orchestrates the prediction flow, saves results to the database, and generates recommendations.
- `app/database.py`: MongoDB connection and index initialization.
- `scripts/seed_db.py`: Script to populate the database with initial mock data and users.

### Frontend (`/frontend`)
- `src/api/`: Axios configuration (`axiosConfig.ts` with interceptors) and API endpoint definitions.
- `src/components/`: Reusable UI components organized by domain (e.g., `/exercise`, `/image`, `/results`, `/synthetic`, `/common`).
- `src/pages/`: Page components corresponding to routes (Dashboards, Upload, Analysis, Auth, Settings).
- `src/contexts/`: React contexts for global state (`AuthContext.tsx`).
- `src/routes/`: Route definitions (`AppRoutes.tsx`) and protected route wrappers (`PrivateRoute.tsx`).

## Database Schema (MongoDB)
- **`users`**: Stores user credentials, roles (Patient, Clinician, Researcher, Admin), and profile details.
- **`analyses`**: Stores X-ray prediction results, confidence scores, image URLs, and review status.
- **`patient_exercises`**: Tracks individual exercise completion records (patient ID, exercise ID, date, completion status).
- **`images`**: Stores metadata for uploaded images.

## Recent Fixes & Improvements (Comprehensive)
1. **Responsive Design Overhaul**: Applied robust CSS Grid (`auto-fit`, `minmax`), Flexbox wrapping, and `box-sizing: border-box` to ensure the `SyntheticGallery`, `ClinicianDashboard`, `ResearcherDashboard`, and `PatientDashboard` never overflow horizontally and adapt perfectly to mobile, tablet, and desktop screens.
2. **Dynamic Clinician Data**: Replaced static mock data on the Clinician Dashboard with real-time database queries. Fixed bugs where non-patients appeared in patient lists and ensured "Recent Activity" only shows the current clinician's actions.
3. **Dynamic Patient Metrics**: Overhauled the exercise completion logic. Pain levels are now dynamically calculated on a 0-100 scale based on KL grade and reduce in real-time as exercises are marked complete. Exercise compliance is accurately calculated against a 10-per-week target.
4. **UX & "Coming Soon" Placeholders**: Implemented `react-hot-toast` notifications globally. Features currently under development (Generate Report, Download Report, Synthetic Generation, Dark Mode, Delete Account) gracefully inform the user they are "Coming Soon" instead of throwing errors or using default browser alerts.
5. **Settings Optimization**: Removed the "Delete Account" button for security and simplified theme preferences by removing the "System" option.
6. **Error Handling**: Fixed a `400 Bad Request` error during exercise completion by robustly handling string vs. ObjectId conversions in the backend. Improved login error messages to show exact backend rejection reasons instead of generic "Session Expired" alerts.
7. **AI Model Integration**: Fixed Hugging Face API parsing errors (handling percentage strings) and implemented grayscale variance checks to reject non-X-ray image uploads.
8. **Version Control**: Project successfully initialized with Git, configured with a comprehensive `.gitignore` and `README.md`, and pushed to the `jaffer` branch on GitHub.

## Setup & Running

### Prerequisites
- Node.js (v14+)
- Python (v3.8+)
- MongoDB (Local or Atlas)

### 1. Backend
```bash
cd backend
python -m venv venv
# Activate venv (Windows: venv\Scripts\activate | Mac/Linux: source venv/bin/activate)
pip install -r requirements.txt
python run.py
```

### 2. Frontend
```bash
cd frontend
npm install
npm start
```

## Future Enhancements (Roadmap)
- **Report Generation**: Implement backend PDF/JSON generation for clinical reports.
- **Synthetic Generation Backend**: Connect the UI controls to a backend GAN/Diffusion model to actually generate synthetic images.
- **Dark Mode**: Implement persistent dark mode state across the application.
- **Advanced Validation**: Implement a zero-shot classification model (like CLIP) for more robust X-ray validation.
