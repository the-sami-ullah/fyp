# OsteoX Project Documentation

## Overview
OsteoX is a comprehensive AI-powered web application designed for the detection, analysis, and management of Osteoarthritis (OA) from knee X-rays. The platform serves multiple roles including Patients, Clinicians, Researchers, and Administrators, providing tailored dashboards and functionalities for each.

## Architecture
The project follows a modern client-server architecture:
- **Frontend**: Built with React, TypeScript, and Vite. It uses React Router for navigation, Context API for state management (like Authentication), and Axios for API communication.
- **Backend**: Built with Python and Flask. It provides RESTful APIs, handles authentication via JWT, and integrates with a MongoDB database.
- **AI Integration**: Uses Hugging Face's Gradio Client to communicate with a deployed ResNet50 model (`jklhbib/osteo`) for predicting the Kellgren-Lawrence (KL) grade of knee X-rays.

## Key Features

### 1. AI-Powered X-ray Analysis
- **Upload**: Patients and clinicians can upload knee X-ray images.
- **Validation**: The system validates if the uploaded image is an X-ray using a heuristic (grayscale variance check) before sending it to the AI model.
- **Prediction**: The image is sent to the Hugging Face model which returns the KL Grade (0-4) and a confidence score.
- **Results & Recommendations**: Based on the KL grade, the system generates clinical recommendations and displays the results on a detailed analysis page.

### 2. Role-Based Dashboards
- **Patient Dashboard**: Shows current KL grade, exercise compliance, pain level trends, recent analyses, and a weekly exercise plan.
- **Clinician Dashboard**: (Phase 2/3) Allows doctors to manage patients, review AI analyses, and adjust treatment plans.
- **Researcher Dashboard**: (Phase 3) Provides access to anonymized data and synthetic image generation tools.
- **Admin Dashboard**: (Phase 4) System metrics, user management, and audit logs.

### 3. Exercise & Wellness Management
- Patients receive tailored exercise plans based on their KL grade.
- The system tracks daily exercise completion and calculates compliance.
- Patients can log their pain levels, which are visualized on their dashboard.

### 4. Analysis History
- All AI predictions are saved to the database.
- Users can view their past analyses, track the progression of their condition, and download reports.

## Codebase Structure

### Backend (`/backend`)
- `run.py`: The entry point for the Flask application.
- `app/__init__.py`: App factory, configures CORS, and registers blueprints.
- `app/routes/`: Contains API endpoints grouped by feature (`auth.py`, `predict.py`, `image.py`, `patient.py`, etc.).
- `app/services/`: Contains business logic.
  - `inference_service.py`: Handles communication with the Hugging Face model and image validation.
  - `analysis_service.py`: Orchestrates the prediction flow, saves results to the database, and generates recommendations.
- `app/database.py`: MongoDB connection and index initialization.

### Frontend (`/frontend`)
- `src/api/`: Axios configuration and API endpoint definitions (`endpoints.ts`, `predictionApi.ts`, etc.).
- `src/components/`: Reusable UI components (Cards, Modals, Upload Zones).
- `src/pages/`: Page components corresponding to routes (Dashboards, Upload, Analysis, Auth).
- `src/contexts/`: React contexts for global state (AuthContext).
- `src/routes/`: Route definitions and protected route wrappers.

## Recent Fixes & Improvements
1. **AI Model Integration**: Fixed the `ValueError` caused by the Hugging Face API returning confidence scores as strings with percentage signs (e.g., `'91.49%'`). The backend now properly parses this into a float.
2. **X-ray Validation**: Implemented a validation step in `inference_service.py` that checks the color variance of the uploaded image. If the image has too much color (i.e., it's not grayscale like a typical X-ray), it is rejected, and the frontend displays a specific error message.
3. **Analysis History**: Fixed the history endpoint (`/api/analysis/history`) which was previously querying the database using the wrong field name (`patient_id` instead of `userId`). The history now correctly loads on the frontend.
4. **Endpoint Alignment**: Ensured that the frontend API calls match the backend route definitions exactly (e.g., `/api/upload/xray`).

## Setup & Running
1. **Backend**:
   ```bash
   cd backend
   pip install -r requirements.txt
   python run.py
   ```
2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Future Enhancements
- Implement a more robust zero-shot classification model (like CLIP) for X-ray validation.
- Complete the Clinician and Researcher dashboards.
- Add synthetic image generation capabilities using GANs or Diffusion models.
