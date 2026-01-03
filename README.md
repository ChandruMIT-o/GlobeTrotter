# GlobeTrotter

The overarching vision for GlobeTrotter is to become a personalized, intelligent, and collaborative platform that transforms the way individuals plan and experience travel.

# Fullstack Application (React + FastAPI)

This repository contains a fullstack application with a **React (TypeScript + Vite)** frontend and a **FastAPI (Python)** backend.

## 📂 Project Structure

```text
root/
├── frontend/      # React Application (Vite + TypeScript)
├── backend/       # FastAPI Application (Python)
└── README.md      # Setup Instructions

```

## 🛠 Prerequisites

Ensure you have the following installed on your machine:

-   **Node.js** (v18 or higher) & **npm**
-   **Python** (v3.10 or higher) & **pip**

---

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd <your-project-folder>

```

### 2. Backend Setup (FastAPI)

Open a terminal and navigate to the backend folder to set up the Python environment.

**Mac / Linux:**

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

```

**Windows (PowerShell):**

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate
pip install -r requirements.txt

```

> **Note:** If you add new Python packages, remember to update the requirements file:
> `pip freeze > requirements.txt`

### 3. Frontend Setup (React)

Open a **new terminal** (do not close the backend one yet) and navigate to the frontend folder.

```bash
cd frontend
npm install

```

---

## 🏃‍♂️ Running the Application

You need to run the backend and frontend in **two separate terminal windows**.

### Terminal 1: Start Backend Server

Make sure your virtual environment is activated before running this.

```bash
cd backend
# Activate venv if not already active (source venv/bin/activate OR .\venv\Scripts\Activate)
uvicorn main:app --reload

```

-   **API URL:** `http://localhost:8000`
-   **API Docs (Swagger UI):** `http://localhost:8000/docs`

### Terminal 2: Start Frontend Server

```bash
cd frontend
npm run dev

```

-   **Frontend URL:** `http://localhost:5173` (or the port shown in your terminal)

---

## 📝 Configuration

### Environment Variables

If the project requires environment variables (e.g., database URLs, API keys), create `.env` files in the respective directories based on provided examples.

-   **Backend:** Create `backend/.env`
-   **Frontend:** Create `frontend/.env`

### CORS Note

If the Frontend cannot talk to the Backend, ensure `CORSMiddleware` is properly configured in `backend/main.py` to allow requests from `http://localhost:5173`.

```

```
