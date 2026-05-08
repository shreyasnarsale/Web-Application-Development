# Student CGPA Calculator — Cloud Computing Mini Project (PaaS)

> **Subject:** Cloud Computing | **Topic:** PaaS Deployment  
> **Tech Stack:** Python Flask · Bootstrap 5 · Vanilla JS · Gunicorn  
> **Deployment Platform:** Render / Heroku / Google App Engine

---

## 📌 Project Overview

The **Student CGPA Calculator** is a fully responsive, cloud-deployed web application that:

- Accepts **student details** (name, roll number)
- Allows **dynamic input** of semesters, subjects, grades, and credits
- **Calculates SGPA** for each semester using the credit-weighted formula
- **Calculates overall CGPA** across all semesters
- **Classifies performance** (Outstanding / Distinction / First Class / etc.)
- Validates all inputs and displays appropriate error messages

---

## 📂 Project Structure

```
Student CGPA Calculator/
├── app.py                  # Flask backend (API + routes)
├── templates/
│   └── index.html          # Main HTML page (Jinja2 template)
├── static/
│   ├── style.css           # Custom dark-theme CSS
│   └── script.js           # Dynamic DOM + AJAX logic
├── requirements.txt        # Python dependencies
├── Procfile                # Heroku deployment config
├── app.yaml                # Google App Engine config
└── README.md               # This file
```

---

## ⚙️ Modules

| Module | Description |
|---|---|
| **Student Information** | Captures name and roll/PRN number |
| **Grade Input** | Dynamic subject table with grade dropdown (O, A+, A … F) |
| **CGPA Calculation** | Credit-weighted SGPA & CGPA via Flask API |
| **Result Display** | Summary card + semester breakdown cards |
| **Deployment** | Configured for Render / Heroku / Google App Engine |

---

## 🧮 Calculation Formula

```
SGPA  = Σ(Grade Point × Subject Credits) ÷ Σ(Subject Credits)   [per semester]
CGPA  = Σ(Grade Points × Credits) ÷ Σ(All Credits)              [overall]
```

### Grade Point Table

| Grade | Points | Performance |
|---|---|---|
| O | 10 | Outstanding (≥90%) |
| A+ | 9 | Excellent (80–89%) |
| A | 8 | Very Good (70–79%) |
| B+ | 7 | Good (60–69%) |
| B | 6 | Above Average (55–59%) |
| C | 5 | Average (50–54%) |
| D | 4 | Pass (45–49%) |
| F | 0 | Fail (<45%) |

### CGPA Classification

| CGPA Range | Classification |
|---|---|
| 9.0 – 10.0 | Outstanding |
| 8.0 – 9.0 | Distinction |
| 7.0 – 8.0 | First Class |
| 6.0 – 7.0 | Second Class |
| 5.0 – 6.0 | Pass |
| < 5.0 | Fail / Needs Improvement |

---

## 🚀 Local Setup & Running

### Prerequisites
- Python 3.10+
- pip

### Steps

```bash
# 1. Clone / navigate to the project folder
cd "Student CGPA Calculator"

# 2. Create a virtual environment
python -m venv venv

# 3. Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# 4. Install dependencies
pip install -r requirements.txt

# 5. Run the Flask development server
python app.py
```

Open your browser at **http://127.0.0.1:5000**

---

## ☁️ PaaS Deployment

### Option 1: Deploy on Render (Recommended)

1. Push your project to a **GitHub repository**
2. Go to [https://render.com](https://render.com) → **New Web Service**
3. Connect your GitHub repo
4. Set the following:
   - **Runtime:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
5. Click **Deploy** — Render provides a live HTTPS URL instantly

### Option 2: Deploy on Heroku

```bash
# Install Heroku CLI, then:
heroku login
heroku create student-cgpa-calculator
git init
git add .
git commit -m "Initial commit"
heroku git:remote -a student-cgpa-calculator
git push heroku main
heroku open
```

### Option 3: Deploy on Google App Engine

```bash
# Install Google Cloud SDK, then:
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
gcloud app deploy app.yaml
gcloud app browse
```

---

## 🖥️ Application Features

| Feature | Details |
|---|---|
| Multi-semester support | Add/remove semesters dynamically |
| Dynamic subject rows | Add/remove subjects per semester |
| Grade dropdown | O, A+, A, B+, B, C, D, F |
| Real-time validation | Client-side + server-side checks |
| Responsive design | Mobile-first Bootstrap 5 layout |
| Dark mode UI | Premium glassmorphism design |
| Print report | Browser print with optimised CSS |
| REST API | `/calculate` endpoint returns JSON |

---

## 📡 API Reference

### `POST /calculate`

**Request Body (JSON):**
```json
{
  "student_name": "Rahul Sharma",
  "roll_number": "2021CS0042",
  "semesters": [
    [
      { "name": "Mathematics", "grade": "A+", "credits": 4 },
      { "name": "Physics",     "grade": "A",  "credits": 3 }
    ],
    [
      { "name": "DSA",         "grade": "O",  "credits": 4 },
      { "name": "OS",          "grade": "B+", "credits": 3 }
    ]
  ]
}
```

**Response (JSON):**
```json
{
  "success": true,
  "student_name": "Rahul Sharma",
  "roll_number": "2021CS0042",
  "cgpa": 8.71,
  "total_credits": 14,
  "total_grade_points": 121.9,
  "classification": { "label": "Distinction", "badge": "badge-distinction" },
  "semester_results": [...]
}
```

---

## 🎯 Sample Output

**Student:** Rahul Sharma | **Roll:** 2021CS0042

| Semester | Subjects | Credits | SGPA | Classification |
|---|---|---|---|---|
| Sem 1 | Maths (A+), Physics (A) | 7 | 8.57 | Distinction |
| Sem 2 | DSA (O), OS (B+) | 7 | 8.86 | Distinction |
| **Overall** | | **14** | **CGPA: 8.71** | **Distinction** |

---

## ❓ Viva Questions & Answers

**Q1. What is PaaS in Cloud Computing?**  
A: Platform as a Service (PaaS) provides a ready-to-use platform (OS, runtime, database) for developers to build and deploy applications without managing the underlying infrastructure. Examples: Render, Heroku, Google App Engine.

**Q2. Why did you choose Flask for this project?**  
A: Flask is a lightweight Python micro-framework that is easy to set up, requires minimal boilerplate, and is well-suited for small-to-medium REST API projects. It integrates seamlessly with Jinja2 templates and is supported by all major PaaS platforms.

**Q3. What is Gunicorn and why is it used?**  
A: Gunicorn (Green Unicorn) is a production-grade WSGI HTTP server for Python apps. Flask's built-in server is only for development; Gunicorn handles concurrent requests efficiently in production.

**Q4. How is CGPA calculated in your application?**  
A: CGPA = Σ(Grade Point × Credits for each subject across all semesters) ÷ Σ(All Credits). This is the credit-weighted average as recommended by UGC/AICTE.

**Q5. How does the frontend communicate with the backend?**  
A: The JavaScript frontend sends an asynchronous `fetch()` POST request with JSON data to the `/calculate` Flask route. The server processes and returns JSON, which the frontend renders dynamically.

**Q6. What validation is performed?**  
A: Client-side: empty field checks, positive credit values, all subject names filled. Server-side: same checks re-validated in Python, invalid grade detection, zero-credit guard.

**Q7. What is the difference between SGPA and CGPA?**  
A: SGPA (Semester Grade Point Average) is the weighted average for a single semester. CGPA (Cumulative Grade Point Average) is the overall weighted average across all completed semesters.

**Q8. Which PaaS platforms can this app be deployed on?**  
A: Render, Heroku, Google App Engine, Railway, and any platform that supports Python + gunicorn.

---

## ✅ Conclusion

This project successfully demonstrates the development and PaaS deployment of a **Student CGPA Calculator** web application. It covers:

- **Cloud Computing Concepts:** PaaS deployment, scalable hosting
- **Backend Development:** Python Flask REST API with robust validation
- **Frontend Development:** Responsive, dark-themed UI with Bootstrap 5 & Vanilla JS
- **Deployment:** Configured for Render, Heroku, and Google App Engine
- **Academic Relevance:** Real-world credit-based grading as per UGC/AICTE guidelines

The application is beginner-friendly, well-commented, and ready for college practical submission.

---

*Cloud Computing Mini Project — Student CGPA Calculator using PaaS*
