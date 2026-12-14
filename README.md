# 🎓 Student Mental Health Score Predictor

An end-to-end Machine Learning web application that predicts a student's **Mental Health Score** (on a continuous scale from ~3 to 10) based on daily social media usage, phone unlocks, study hours, physical activity, sleep duration, and self-reported stress levels.

Built with **scikit-learn**, **FastAPI**, and **React (Vite)**, and configured for cloud deployment on **Render** (backend) and **Netlify** (frontend).

---

## ✨ Features

- **End-to-End ML Pipeline:** Automated preprocessing using `ColumnTransformer` (imputation, `log1p` skewness correction, standard scaling, ordinal encoding for stress levels, and one-hot encoding for nominal features) paired with a trained regression model (`Mental_Health_Model.pkl`).
- **RESTful FastAPI Backend:** Strongly typed request and response validation using Pydantic (`StudentData` & `PredictionResponse`), CORS support, and interactive Swagger API documentation.
- **Interactive React Frontend:** Modular component architecture with real-time range sliders, stress-level pill selectors, color-coded score feedback, and environment-based API configuration.

---

## 🏗️ Project Structure

```text
MentalHealthScroePredictor/
├── backend/
│   ├── Mental_Health_Model.pkl     # Serialized scikit-learn pipeline
│   ├── main.py                     # FastAPI application & prediction endpoint
│   └── requirements.txt            # Python dependencies (pinned for deployment)
├── frontend/
│   ├── .env.example                # Environment variable template
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── components/             # Modular UI sections (Header, Profile, SocialMedia, Lifestyle, Result)
│       ├── constants/              # Dropdown options & initial form state
│       ├── services/               # API service layer (predictMentalHealth)
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
├── .gitignore
└── README.md
```

---

## 🛠️ Tech Stack

- **Machine Learning:** Python 3.12, scikit-learn (`1.6.1`), pandas, NumPy, joblib
- **Backend:** FastAPI, Uvicorn, Pydantic
- **Frontend:** React, Vite, CSS3
- **Deployment:** Render (Backend API), Netlify (Frontend UI)

---

## 📊 Dataset & Model Overview

- **Dataset:** `Student_Social_Media_And_Mental_Health_Impact.csv` (5,000 student records across 13 features).
- **Target Variable:** `Mental_Health_Score` (continuous numerical regression target).
- **Key Feature Engineering:** High-cardinality `Country` values are grouped into the top 10 most frequent countries (`India`, `USA`, `Canada`, `Australia`, `UK`, `Germany`, `Mexico`, `Turkey`, `France`, and `Other`) before inference.

---

## 🚀 Local Setup & Installation

### Prerequisites

- **Conda** (Anaconda or Miniconda) or Python 3.12+
- **Node.js** (v18+) & npm

### 1. Clone the Repository

```bash
git clone <your-github-repo-url>
cd MentalHealthScroePredictor
```

### 2. Run the FastAPI Backend

Create and activate the Conda environment, install dependencies, and start the Uvicorn server:

```bash
cd backend
conda create -n mh_api python=3.12 -y
conda activate mh_api
pip install -r requirements.txt

uvicorn main:app --reload --port 8001
```

- Backend API URL: `http://127.0.0.1:8001`
- Interactive Swagger Docs: `http://127.0.0`

### 3. Run the React Frontend

Open a second terminal window in the project root:

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/` (you can copy `.env.example`):

```env
VITE_API_URL=http://127.0.0.1:8001
```

Start the Vite development server:

```bash
npm run dev
```

- Frontend App URL: `http://localhost:5173`

---

## 🔌 API Reference

### `POST /predict`

Accepts student demographic, social media, and lifestyle metrics and returns the predicted mental health score.

#### Sample Request Body

```json
{
  "age": 21,
  "gender": "Female",
  "country": "India",
  "academic_level": "Undergraduate",
  "most_used_platform": "Instagram",
  "purpose_of_use": "Entertainment",
  "avg_daily_usage_hours": 4.5,
  "daily_unlocks": 55,
  "study_hours": 3.5,
  "physical_activity_hours": 1.0,
  "sleep_hours_per_night": 7.0,
  "stress_level": "Medium"
}
```

#### Sample Response (`200 OK`)

```json
{
  "predicted_mental_health_score": 6.85
}
```

---

## ☁️ Cloud Deployment

### Backend Deployment (Render)

1. Create a new **Web Service** on [Render](https://render.com) connected to this GitHub repository.
2. Set **Root Directory** to `backend`.
3. Set **Build Command** to `pip install -r requirements.txt`.
4. Set **Start Command** to `uvicorn main:app --host 0.0.0.0 --port $PORT`.
5. Deploy and copy the generated `.onrender.com` URL.

### Frontend Deployment (Netlify)

1. Import the same repository into [Netlify](https://netlify.com).
2. Set **Base directory** to `frontend`.
3. Set **Build command** to `npm run build` and **Publish directory** to `frontend/dist`.
4. Add an environment variable in Netlify:
   - **Key:** `VITE_API_URL`
   - **Value:** `https://<your-render-service>.onrender.com`
5. Deploy the site.

---

## ⚠️ Disclaimer

This tool is built for educational and analytical purposes using synthetic/survey student data. It is not a clinical diagnostic instrument and should not replace professional mental health advice.

# 🎓 MentalHealthScorePredictorUsingML

An end-to-end Machine Learning web application that predicts a student's **Mental Health Score** (on a continuous scale from ~3 to 10) based on daily social media usage, phone unlocks, study hours, physical activity, sleep duration, and self-reported stress levels.

---

## ⚡ Quick Start & Commands Reference

### 1. Git Workflow

Check repository status, sync remote changes, and push updates:

```bash
# Check current working tree status
git status

# Fetch GitHub's changes and merge them into local main
git pull --no-rebase origin main

# Push local commits to GitHub
git push origin main
```

### 2. Conda Environment & Backend Setup

Create the isolated Conda environment, install dependencies, and freeze `requirements.txt`:

```bash
cd backend

# Create and activate Conda environment
conda create -n mh_api python=3.12 -y
conda activate mh_api

# Install required Python packages (pin scikit-learn==1.6.1 to match trained model)
pip install fastapi uvicorn scikit-learn==1.6.1 pandas joblib pydantic

# Export exact dependencies for Render deployment
pip freeze > requirements.txt
```

### 3. Run the FastAPI Server

```bash
# Start on default port (8000)
uvicorn main:app --reload

# Or start on port 8001 (if port 8000 is already in use)
uvicorn main:app --reload --port 8001
```
