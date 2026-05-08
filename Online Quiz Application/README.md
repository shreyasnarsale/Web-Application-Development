# 🌩️ Online Quiz Application using PaaS

> **Cloud Computing Mini Project** — Built with Python Flask, SQLite & Bootstrap 5  
> Deployed on PaaS (Render / Heroku / Google App Engine)

---

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Project Structure](#project-structure)
4. [Modules](#modules)
5. [Setup & Run Locally](#setup--run-locally)
6. [Deployment on PaaS](#deployment-on-paas)
7. [Output Explanation](#output-explanation)
8. [Viva Questions & Answers](#viva-questions--answers)
9. [Conclusion](#conclusion)

---

## 📌 Project Overview

The **Online Quiz Application** is a cloud-hosted web application that allows users to:
- Register and log in securely
- Attempt a multiple-choice quiz with a countdown timer
- View their score, percentage, and time taken
- Compare with others on a global leaderboard

This project demonstrates the use of **Platform as a Service (PaaS)** for deploying a Python Flask web application without managing server infrastructure.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 User Auth | Register/Login with hashed passwords |
| 📝 MCQ Quiz | 15 questions across 5 categories |
| ⏱️ Timer | 10-minute countdown with auto-submit |
| 📊 Score | Real-time calculation with percentage |
| 🏆 Leaderboard | Top 10 players ranked by best score |
| 📱 Responsive | Mobile-first Bootstrap 5 design |
| 🌩️ PaaS Ready | Render, Heroku, Google App Engine configs |

---

## 📁 Project Structure

```
Online Quiz Application/
├── app.py                  # Main Flask application
├── database.db             # SQLite database (auto-created)
├── requirements.txt        # Python dependencies
├── Procfile                # Heroku deployment
├── app.yaml                # Google App Engine config
├── runtime.txt             # Python version spec
├── README.md               # Project documentation
├── templates/
│   ├── base.html           # Base layout template
│   ├── home.html           # Landing page
│   ├── login.html          # Login page
│   ├── register.html       # Registration page
│   ├── dashboard.html      # Quiz dashboard
│   ├── quiz.html           # Quiz page
│   ├── result.html         # Result page
│   ├── leaderboard.html    # Leaderboard page
│   └── 404.html            # Error page
└── static/
    ├── css/
    │   └── style.css       # Custom styles
    └── js/
        └── main.js         # Custom JavaScript
```

---

## 🧩 Modules

### 1. Authentication Module
- **Register**: Username, email, password (hashed with Werkzeug)
- **Login**: Session-based authentication
- **Logout**: Clears session safely
- **Validation**: Client-side (JS) + Server-side (Python)

### 2. Quiz Management Module
- Loads randomised questions from SQLite DB
- One question displayed at a time with navigation
- Quick-nav dots show answered/unanswered status
- Confirm-before-submit modal

### 3. Timer Module
- 10-minute (600-second) JavaScript countdown
- Timer box turns red in last 60 seconds
- Auto-submits quiz when time expires

### 4. Result Calculation Module
- POST to `/submit` sends `{answers, time_taken}` as JSON
- Server compares answers to `correct_option` in DB
- Returns score, total, percentage
- Grade bands: Excellent (≥80%), Good (≥60%), Average (≥40%), Needs Work (<40%)

### 5. Database Module (SQLite)
Three tables:
- `users` — id, username, email, hashed_password
- `questions` — id, question_text, 4 options, correct_option, category
- `results` — id, user_id, score, total, percentage, time_taken, timestamp

### 6. Deployment Module
- `requirements.txt` — pip dependencies
- `Procfile` — Heroku/Render start command
- `app.yaml` — Google App Engine config
- `runtime.txt` — Python version

---

## 🛠️ Setup & Run Locally

### Prerequisites
- Python 3.10+
- pip

### Steps

```bash
# 1. Navigate to project folder
cd "Online Quiz Application"

# 2. Create virtual environment
python -m venv .venv

# 3. Activate virtual environment
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

# 4. Install dependencies
pip install -r requirements.txt

# 5. Run the application
python app.py
```

Open your browser at: **http://localhost:5000**

> The database and tables are created automatically on first run.

---

## ☁️ Deployment on PaaS

### Option A — Render (Recommended, Free Tier)

1. Push code to a **GitHub repository**
2. Go to [https://render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Set the following:
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
   - **Environment**: Python 3
5. Add Environment Variable:
   - `SECRET_KEY` = `your-random-secret-key`
6. Click **Deploy** → get a live URL like `https://your-app.onrender.com`

### Option B — Heroku

```bash
# 1. Install Heroku CLI and login
heroku login

# 2. Create app
heroku create your-quiz-app-name

# 3. Set secret key
heroku config:set SECRET_KEY=your-secret-key

# 4. Deploy
git add .
git commit -m "Deploy quiz app"
git push heroku main

# 5. Open
heroku open
```

### Option C — Google App Engine

```bash
# 1. Install Google Cloud SDK
# 2. Login
gcloud auth login

# 3. Create project
gcloud projects create your-project-id

# 4. Deploy
gcloud app deploy app.yaml

# 5. Open
gcloud app browse
```

---

## 📤 Output Explanation

| Page | Description |
|---|---|
| **Home** | Landing page with hero section, features, and how-it-works |
| **Register** | Form with real-time password strength indicator and validation |
| **Login** | Secure login with session management |
| **Dashboard** | Shows best score, attempt count, quiz info, and recent history |
| **Quiz** | 15 MCQs with timer, navigation dots, and submit modal |
| **Result** | Animated circular score ring, grade, correct/wrong/time stats |
| **Leaderboard** | Podium for top 3, full ranked table for top 10 |

---

## ❓ Viva Questions & Answers

**Q1. What is PaaS?**  
A: Platform as a Service is a cloud model where the provider manages the infrastructure, OS, and runtime. Developers only focus on deploying their application code. Examples: Heroku, Google App Engine, Render.

**Q2. Why Flask for this project?**  
A: Flask is a lightweight Python micro-framework ideal for small to medium web apps. It is simple, beginner-friendly, and easy to deploy on any PaaS platform.

**Q3. What database is used and why?**  
A: SQLite is used because it is serverless, requires no configuration, and stores everything in a single `.db` file — ideal for development and small-scale PaaS deployments.

**Q4. How are passwords stored securely?**  
A: Passwords are hashed using `werkzeug.security.generate_password_hash` (PBKDF2-SHA256) before storing. The plain text password is never saved.

**Q5. What is Gunicorn and why is it used?**  
A: Gunicorn (Green Unicorn) is a production-grade WSGI HTTP server for Python apps. Flask's built-in server is not suitable for production — Gunicorn handles multiple concurrent requests.

**Q6. What is the purpose of the Procfile?**  
A: The `Procfile` tells Heroku/Render which command to run to start the web server. `web: gunicorn app:app` starts Gunicorn serving the Flask `app` object from `app.py`.

**Q7. How does the quiz timer work?**  
A: A JavaScript `setInterval` decrements a 600-second counter every 1000ms. The remaining time is displayed in `MM:SS` format. When it hits 0, it auto-submits via a fetch POST request.

**Q8. What is session management in Flask?**  
A: Flask uses signed cookies (secured by `SECRET_KEY`) to store session data (like `user_id`) client-side. The `@login_required` decorator checks for `user_id` in `session` before allowing access.

**Q9. What are the 3 cloud service models?**  
A: IaaS (Infrastructure as a Service), PaaS (Platform as a Service), and SaaS (Software as a Service). This project uses PaaS for deployment.

**Q10. How is the leaderboard computed?**  
A: An SQL query joins `results` and `users`, groups by `user_id`, selects `MAX(percentage)` per user, and orders descending — returning the top 10 players.

---

## ✅ Conclusion

The **Online Quiz Application using PaaS** demonstrates a complete, full-stack web application life cycle:

1. **Development** — Python Flask backend, SQLite database, Bootstrap 5 frontend
2. **Authentication** — Secure user registration and login with hashed passwords
3. **Quiz Engine** — Timer-based, randomised MCQ quiz with instant scoring
4. **Cloud Deployment** — Configured for Render, Heroku, and Google App Engine

This project highlights how **PaaS platforms** simplify deployment by abstracting away server management, allowing developers to focus purely on application development. The application is beginner-friendly, well-structured, and ready for cloud hosting with zero additional infrastructure setup.

---

*Cloud Computing Mini Project | Python Flask + SQLite + Bootstrap 5 | Deployed on PaaS*
