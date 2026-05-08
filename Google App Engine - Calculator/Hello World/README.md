# ☁️ Hello World – Flask Web Application
### Cloud Computing Practical | Application 1

A beginner-friendly **Hello World** web application built with **Python Flask**.
It displays a greeting message, a welcome paragraph, and the **live current date & time** — all rendered via Flask's Jinja2 template engine.

---

## 📁 Project Structure

```
Hello World/
│
├── app.py              ← Flask application & routing
├── requirements.txt    ← Python dependencies
├── Procfile            ← Heroku / Render deployment
├── app.yaml            ← Google App Engine config
│
├── templates/
│   ├── index.html      ← Home page (Hello World)
│   └── about.html      ← About / Info page
│
└── static/
    ├── style.css       ← Responsive dark-theme stylesheet
    └── script.js       ← Live clock + micro-animations
```

---

## 🚀 How to Run Locally

### Step 1 – Install Flask
```bash
pip install -r requirements.txt
```

### Step 2 – Start the Server
```bash
python app.py
```

### Step 3 – Open in Browser
```
http://localhost:5000/
http://localhost:5000/about
```

---

## 🔀 Flask Routes

| Route    | Function   | Description                        |
|----------|------------|------------------------------------|
| `/`      | `index()`  | Home page – Hello World + Date/Time|
| `/about` | `about()`  | About page – project info          |

---

## 🛠️ Technologies Used

| Technology   | Purpose                    |
|--------------|----------------------------|
| Python 3.x   | Server-side language        |
| Flask 3.x    | Web framework               |
| Jinja2       | HTML templating engine      |
| HTML5        | Webpage structure           |
| CSS3         | Responsive styling          |
| JavaScript   | Live clock & animations     |

---

## 💡 Key Concepts Demonstrated

- `Flask(__name__)` — initializes the Flask application
- `@app.route('/')` — maps a URL path to a Python function
- `render_template('index.html', ...)` — renders an HTML file with dynamic data
- `datetime.now()` — fetches the current server date and time
- `{{ variable }}` — Jinja2 syntax to display Python variables in HTML

---

## ☁️ Deployment

### Google App Engine
```bash
gcloud app deploy
```

### Heroku / Render
Push to GitHub → connect to Render → auto-deploy via `Procfile`.

---

*Cloud Computing Practical — Application 1: Hello World*
