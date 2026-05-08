# 💱 Currency Converter Application using PaaS

> **Cloud Computing Mini Project** | TE IT | Subject: Cloud Computing

---

## 📋 Project Overview

A **real-time Currency Converter** web application built with **Python Flask** and deployed on a **Platform-as-a-Service (PaaS)** cloud platform. It fetches live exchange rates from a free public API and allows users to instantly convert between 28+ world currencies.

---

## 🗂️ Project Structure

```
Currency Converter Application/
├── app.py                  ← Flask backend (routes + API logic)
├── templates/
│   └── index.html          ← Frontend HTML (Jinja2 template)
├── static/
│   └── style.css           ← Custom CSS styles
├── requirements.txt        ← Python dependencies
├── Procfile                ← Heroku/Render startup command
├── app.yaml                ← Google App Engine configuration
└── README.md               ← This file
```

---

## ⚙️ Tech Stack

| Layer       | Technology                              |
|-------------|------------------------------------------|
| Backend     | Python 3, Flask 3.0                      |
| Frontend    | HTML5, CSS3, Bootstrap 5.3, JavaScript   |
| API         | ExchangeRate-API (free, no key required) |
| Server      | Gunicorn (WSGI production server)        |
| Deployment  | Google App Engine / Heroku / Render      |
| Icons       | Bootstrap Icons 1.11                     |
| Fonts       | Google Fonts (Inter, Space Grotesk)      |

---

## ✅ Features

- 🔄 **Real-time exchange rates** via `exchangerate-api.com`
- 💱 **28+ currencies** supported
- 🔀 **Swap currencies** with one click
- ⚡ **Quick Convert** buttons for popular pairs
- ✅ **Input validation** (empty, negative, non-numeric)
- ❌ **Error handling** for API failures, timeouts, network issues
- 📱 **Fully responsive** — works on mobile, tablet, desktop
- 🌙 **Dark mode** premium UI with glassmorphism design

---

## 🚀 Local Setup & Run

### Step 1 — Clone or Download the Project
```bash
# If using Git:
git clone <repository-url>
cd "Currency Converter Application"
```

### Step 2 — Create a Virtual Environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

### Step 3 — Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 4 — Run the Application
```bash
python app.py
```

### Step 5 — Open in Browser
```
http://localhost:5000
```

---

## ☁️ PaaS Deployment Guide

---

### 🔵 Option A — Deploy on Render (Easiest — Free Tier)

1. Push your code to **GitHub**
2. Go to [https://render.com](https://render.com) → Sign Up / Log In
3. Click **"New"** → **"Web Service"**
4. Connect your GitHub repository
5. Configure:
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
6. Click **"Create Web Service"**
7. Render will build and deploy automatically ✅
8. Your app will be live at: `https://your-app-name.onrender.com`

---

### 🟣 Option B — Deploy on Heroku

#### Prerequisites
- Install [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)
- Heroku account (free tier available)

#### Steps
```bash
# Step 1: Login to Heroku
heroku login

# Step 2: Create a new Heroku app
heroku create currency-converter-app

# Step 3: Deploy the code
git init
git add .
git commit -m "Initial commit - Currency Converter App"
git push heroku master

# Step 4: Open the deployed app
heroku open
```
> The `Procfile` file tells Heroku to use `gunicorn app:app` to start the app.

---

### 🔴 Option C — Deploy on Google App Engine

#### Prerequisites
- [Google Cloud SDK](https://cloud.google.com/sdk/docs/install) installed
- Google Cloud Project created

#### Steps
```bash
# Step 1: Authenticate
gcloud auth login

# Step 2: Set your project
gcloud config set project YOUR_PROJECT_ID

# Step 3: Deploy the application
gcloud app deploy

# Step 4: Open the app in browser
gcloud app browse
```
> The `app.yaml` file configures the Python 3.9 runtime and static file handlers.

---

## 📡 API Used

- **API**: ExchangeRate-API  
- **Endpoint**: `https://api.exchangerate-api.com/v4/latest/{BASE_CURRENCY}`  
- **Free Tier**: Up to 1,500 requests/month — no API key needed  
- **Example**: `GET https://api.exchangerate-api.com/v4/latest/USD`

**Sample Response:**
```json
{
  "base": "USD",
  "rates": {
    "INR": 83.24,
    "EUR": 0.92,
    "GBP": 0.79
  }
}
```

---

## 🖥️ Application Screenshots

### Home / Hero Section
- Animated dark-themed hero with gradient text
- Live rates status pill in navbar
- Project stats: 28+ currencies, Live Rates, PaaS

### Converter Section
- Amount input field with validation
- From/To currency dropdowns (28+ options)
- Swap button to reverse currency direction
- Convert Now button with loading spinner

### Result Display
- ✅ Success: Shows original amount → converted amount with exchange rate
- ❌ Error: Shows descriptive error message with retry button

### About Section
- Tech Stack, PaaS Platform, and Key Features cards

---

## 📤 Output Explanation

| Input | From | To  | Output         |
|-------|------|-----|----------------|
| 100   | USD  | INR | ₹ 8,324.00     |
| 500   | EUR  | INR | ₹ 45,600.00    |
| 1     | GBP  | USD | $ 1.27         |
| 250   | AED  | INR | ₹ 5,691.75     |

> Exchange rates are fetched live; actual values will vary.

---

## 🛡️ Error Handling

| Scenario              | Response Shown                                |
|-----------------------|-----------------------------------------------|
| Empty amount field    | "Please enter a valid positive amount."       |
| Negative amount       | "Amount must be greater than zero."           |
| Invalid currency      | "Invalid currency selected."                  |
| API is down           | "Failed to fetch exchange rates."             |
| Network disconnected  | "Unable to reach the exchange rate server."   |
| Request timeout       | "The exchange rate server is taking too long."|

---

## 🎓 Viva Questions & Answers

**Q1. What is Cloud Computing?**  
A: Cloud Computing is the on-demand delivery of IT resources (compute, storage, networking) over the internet with pay-as-you-go pricing, managed by cloud providers like AWS, GCP, and Azure.

**Q2. What is PaaS? How is it used in this project?**  
A: Platform-as-a-Service (PaaS) provides a managed environment to develop and deploy applications without managing the underlying infrastructure. In this project, we deploy the Flask app on Google App Engine / Heroku / Render — all PaaS platforms that manage the OS, runtime, scaling, and networking.

**Q3. What is the difference between IaaS, PaaS, and SaaS?**  
A: IaaS (e.g., AWS EC2) — you manage VMs and OS. PaaS (e.g., Heroku) — platform manages runtime; you manage code. SaaS (e.g., Gmail) — you only use the software, no infrastructure management.

**Q4. Why is Flask used in this project?**  
A: Flask is a lightweight Python web framework ideal for building REST APIs and web applications. It's easy to learn, has minimal boilerplate, and is widely supported on PaaS platforms.

**Q5. What is Gunicorn and why is it needed?**  
A: Gunicorn is a production-grade WSGI HTTP server. Flask's built-in server is for development only. PaaS platforms require a production server like Gunicorn to handle concurrent requests reliably.

**Q6. What is the purpose of requirements.txt?**  
A: It lists all Python package dependencies with exact versions. PaaS platforms read this file to install the required packages in the cloud environment during deployment.

**Q7. What is app.yaml?**  
A: It is the deployment descriptor for Google App Engine. It specifies the Python runtime, entry point, environment variables, scaling settings, and static file handlers.

**Q8. What is a Procfile?**  
A: A Procfile (used by Heroku and Render) declares the process types for an application. The `web:` type tells the platform the command to start the web server: `gunicorn app:app`.

**Q9. How are real-time exchange rates fetched?**  
A: The Flask backend sends an HTTP GET request to `https://api.exchangerate-api.com/v4/latest/{FROM_CURRENCY}` using Python's `requests` library. The JSON response contains a `rates` dictionary from which we extract the target currency's rate.

**Q10. What is auto-scaling in PaaS?**  
A: Auto-scaling automatically adjusts the number of running instances based on traffic. When more users access the app, the platform spins up new instances; when traffic drops, it scales down — reducing cost and ensuring performance.

---

## 🏁 Conclusion

This **Currency Converter Application** successfully demonstrates the use of **Platform-as-a-Service (PaaS)** in a real-world scenario. The project:

- Implements a complete **full-stack web application** using Python Flask
- Integrates a **live third-party REST API** for real-time currency data
- Demonstrates **cloud deployment** without managing servers or infrastructure
- Covers core PaaS concepts: **managed runtime, auto-scaling, environment configuration**
- Provides a **professional, responsive UI** suitable for real use

PaaS platforms like Google App Engine, Heroku, and Render abstract away infrastructure complexity, allowing developers to focus purely on application logic — a core benefit of cloud computing.

---

*© 2024 Currency Converter App — Cloud Computing Mini Project*
