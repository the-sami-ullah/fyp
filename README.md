# OsteoX - AI-Powered Osteoarthritis Detection & Management

OsteoX is a comprehensive web application designed to assist in the detection, monitoring, and management of Knee Osteoarthritis (OA). Leveraging advanced AI models (like StyleGAN, ResNet, and Vision Transformers), OsteoX analyzes knee X-rays to provide Kellgren-Lawrence (KL) grading. The platform serves three distinct user roles: Patients, Clinicians, and Researchers.

## 🌟 Key Features

### 👨‍⚕️ Clinician Dashboard
- **Review Pending Analyses:** Quickly review and approve AI-generated KL grades for patient X-rays.
- **Patient Management:** View patient lists, send direct messages, and generate clinical reports.
- **Analytics:** Monitor AI accuracy, review times, and patient statistics.

### 🧑‍🦽 Patient Dashboard
- **Exercise Plan:** View and track daily exercises tailored to the patient's condition.
- **Progress Tracking:** Monitor exercise compliance and pain level trends over time.
- **X-ray Upload:** Securely upload new knee X-rays for AI analysis and doctor review.
- **Communication:** Send messages directly to the assigned clinician.

### 🔬 Researcher Dashboard
- **Synthetic Data Generation:** Generate synthetic knee X-rays (using GANs) to augment training datasets.
- **Model Performance:** Track metrics like FID, SSIM, and Accuracy across different AI models.
- **Experiment Tracker:** Manage and export datasets, and initiate model retraining.

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, React Router, Context API, CSS (Responsive Grid/Flexbox)
- **Backend:** Python, Flask, JWT Authentication
- **Database:** MongoDB (via PyMongo)
- **AI Integration:** Hugging Face Gradio Client (for remote inference)

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Python (v3.8 or higher)
- MongoDB (Local or Atlas)

### 1. Clone the Repository
```bash
git clone https://github.com/the-sami-ullah/fyp.git
cd fyp
git checkout jaffer
```

### 2. Backend Setup
Navigate to the backend directory and set up the Python environment:
```bash
cd backend
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the Flask server
python run.py
```
*Note: Ensure your MongoDB instance is running and update any `.env` or `credentials.json` files as required.*

### 3. Frontend Setup
Open a new terminal, navigate to the frontend directory, and start the React app:
```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```
The frontend will typically run on `http://localhost:3000` and the backend on `http://localhost:5000`.

## 📁 Project Structure

```
OsteoX/
├── backend/               # Flask API, AI inference services, DB routes
│   ├── app/               # Application modules (routes, services, models)
│   ├── scripts/           # Database seeding and utility scripts
│   ├── requirements.txt   # Python dependencies
│   └── run.py             # Backend entry point
├── frontend/              # React application
│   ├── public/            # Static assets
│   ├── src/               # React components, pages, contexts, API clients
│   └── package.json       # Node dependencies
├── .gitignore             # Ignored files (node_modules, venv, etc.)
└── README.md              # Project documentation
```

## 🔒 Security & Privacy
- Role-based access control (RBAC) ensures users only see data relevant to their role.
- JWT-based authentication for secure API communication.
- Sensitive files (`.env`, `credentials.json`, `node_modules`, `venv`) are excluded from version control.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
