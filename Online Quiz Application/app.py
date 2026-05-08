from flask import (
    Flask, render_template, request, redirect,
    url_for, session, flash, jsonify
)
from werkzeug.security import generate_password_hash, check_password_hash
from functools import wraps
import sqlite3
import os
import datetime

# ─────────────────────────────────────────────
#  App Configuration
# ─────────────────────────────────────────────
app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "quiz_app_secret_key_2024")

# Database file path (works locally and on PaaS)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE = os.path.join(BASE_DIR, "database.db")


# ─────────────────────────────────────────────
#  Database Helpers
# ─────────────────────────────────────────────
def get_db():
    """Open a database connection."""
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row          # allows dict-style access
    return conn


def init_db():
    """Create tables and seed quiz questions if not already present."""
    conn = get_db()
    cursor = conn.cursor()

    # Users table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id        INTEGER PRIMARY KEY AUTOINCREMENT,
            username  TEXT    UNIQUE NOT NULL,
            email     TEXT    UNIQUE NOT NULL,
            password  TEXT    NOT NULL,
            created_at TEXT   DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Questions table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS questions (
            id              INTEGER PRIMARY KEY AUTOINCREMENT,
            question_text   TEXT    NOT NULL,
            option_a        TEXT    NOT NULL,
            option_b        TEXT    NOT NULL,
            option_c        TEXT    NOT NULL,
            option_d        TEXT    NOT NULL,
            correct_option  TEXT    NOT NULL,
            category        TEXT    DEFAULT 'General'
        )
    """)

    # Results table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS results (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id     INTEGER NOT NULL,
            score       INTEGER NOT NULL,
            total       INTEGER NOT NULL,
            percentage  REAL    NOT NULL,
            time_taken  INTEGER NOT NULL,
            attempted_at TEXT   DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        )
    """)

    # Seed questions only once
    cursor.execute("SELECT COUNT(*) FROM questions")
    if cursor.fetchone()[0] == 0:
        _seed_questions(cursor)

    conn.commit()
    conn.close()


def _seed_questions(cursor):
    """Insert 15 sample quiz questions covering Cloud Computing & General IT."""
    questions = [
        # Cloud Computing
        ("What does PaaS stand for?",
         "Platform as a Service", "Protocol as a Service",
         "Processing as a Service", "Program as a Service",
         "A", "Cloud Computing"),

        ("Which of the following is a PaaS provider?",
         "Google App Engine", "Amazon S3",
         "Cloudflare DNS", "Akamai CDN",
         "A", "Cloud Computing"),

        ("Which cloud service model provides virtual machines?",
         "SaaS", "PaaS", "IaaS", "FaaS",
         "C", "Cloud Computing"),

        ("What is the primary advantage of cloud computing?",
         "High hardware cost", "On-demand resource availability",
         "Physical access required", "Fixed capacity",
         "B", "Cloud Computing"),

        ("Which of the following is NOT a cloud deployment model?",
         "Public Cloud", "Private Cloud",
         "Hybrid Cloud", "Open Cloud",
         "D", "Cloud Computing"),

        # Python / Flask
        ("Which command installs Flask?",
         "pip install flask", "npm install flask",
         "gem install flask", "apt install flask",
         "A", "Python"),

        ("In Flask, which decorator maps a URL to a function?",
         "@app.url()", "@app.route()",
         "@app.path()", "@app.link()",
         "B", "Python"),

        ("What does SQLite store data in?",
         "A server process", "A flat .csv file",
         "A single .db file", "A JSON file",
         "C", "Databases"),

        ("Which HTTP method is used to submit a form?",
         "GET", "PUT", "DELETE", "POST",
         "D", "Web"),

        ("What is a virtual environment used for in Python?",
         "Isolate project dependencies",
         "Speed up Python runtime",
         "Compile Python to machine code",
         "Connect to cloud services",
         "A", "Python"),

        # General IT
        ("What does HTML stand for?",
         "Hyper Text Markup Language",
         "High Transfer Markup Language",
         "Hyper Transfer Meta Language",
         "Hyperlink and Text Markup Language",
         "A", "Web"),

        ("CSS stands for?",
         "Computer Style Sheets",
         "Cascading Style Sheets",
         "Creative Style Syntax",
         "Colorful Style Sheets",
         "B", "Web"),

        ("Which protocol is used for secure web browsing?",
         "HTTP", "FTP", "HTTPS", "SMTP",
         "C", "Networking"),

        ("Which of the following is an open-source RDBMS?",
         "Oracle DB", "Microsoft SQL Server",
         "MySQL", "IBM DB2",
         "C", "Databases"),

        ("What does API stand for?",
         "Application Programming Interface",
         "Automated Program Integration",
         "Application Process Interaction",
         "Advanced Programming Input",
         "A", "General"),
    ]

    cursor.executemany("""
        INSERT INTO questions
            (question_text, option_a, option_b, option_c, option_d,
             correct_option, category)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, questions)


# ─────────────────────────────────────────────
#  Auth Decorator
# ─────────────────────────────────────────────
def login_required(f):
    """Redirect unauthenticated users to the login page."""
    @wraps(f)
    def decorated(*args, **kwargs):
        if "user_id" not in session:
            flash("Please log in to access this page.", "warning")
            return redirect(url_for("login"))
        return f(*args, **kwargs)
    return decorated


# ─────────────────────────────────────────────
#  Routes — Authentication
# ─────────────────────────────────────────────
@app.route("/")
def home():
    """Landing / home page."""
    return render_template("home.html")


@app.route("/register", methods=["GET", "POST"])
def register():
    """User registration page."""
    if "user_id" in session:
        return redirect(url_for("dashboard"))

    if request.method == "POST":
        username = request.form.get("username", "").strip()
        email    = request.form.get("email",    "").strip()
        password = request.form.get("password", "").strip()
        confirm  = request.form.get("confirm",  "").strip()

        # ── Validation ──────────────────────────
        errors = []
        if not username or len(username) < 3:
            errors.append("Username must be at least 3 characters.")
        if not email or "@" not in email:
            errors.append("Enter a valid email address.")
        if not password or len(password) < 6:
            errors.append("Password must be at least 6 characters.")
        if password != confirm:
            errors.append("Passwords do not match.")

        if errors:
            for e in errors:
                flash(e, "danger")
            return render_template("register.html",
                                   username=username, email=email)

        # ── Save to DB ──────────────────────────
        try:
            conn = get_db()
            conn.execute(
                "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
                (username, email, generate_password_hash(password))
            )
            conn.commit()
            conn.close()
            flash("Registration successful! Please log in.", "success")
            return redirect(url_for("login"))
        except sqlite3.IntegrityError:
            flash("Username or email already exists.", "danger")

    return render_template("register.html")


@app.route("/login", methods=["GET", "POST"])
def login():
    """User login page."""
    if "user_id" in session:
        return redirect(url_for("dashboard"))

    if request.method == "POST":
        username = request.form.get("username", "").strip()
        password = request.form.get("password", "").strip()

        if not username or not password:
            flash("Please fill in all fields.", "danger")
            return render_template("login.html", username=username)

        conn = get_db()
        user = conn.execute(
            "SELECT * FROM users WHERE username = ?", (username,)
        ).fetchone()
        conn.close()

        if user and check_password_hash(user["password"], password):
            session["user_id"]  = user["id"]
            session["username"] = user["username"]
            flash(f"Welcome back, {user['username']}!", "success")
            return redirect(url_for("dashboard"))
        else:
            flash("Invalid username or password.", "danger")

    return render_template("login.html")


@app.route("/logout")
@login_required
def logout():
    """Clear session and redirect to home."""
    session.clear()
    flash("You have been logged out.", "info")
    return redirect(url_for("home"))


# ─────────────────────────────────────────────
#  Routes — Quiz
# ─────────────────────────────────────────────
@app.route("/dashboard")
@login_required
def dashboard():
    """Quiz dashboard showing stats and start button."""
    conn = get_db()

    # Best score for logged-in user
    best = conn.execute(
        "SELECT MAX(percentage) FROM results WHERE user_id = ?",
        (session["user_id"],)
    ).fetchone()[0] or 0

    # Total attempts
    attempts = conn.execute(
        "SELECT COUNT(*) FROM results WHERE user_id = ?",
        (session["user_id"],)
    ).fetchone()[0]

    # Total questions available
    total_questions = conn.execute(
        "SELECT COUNT(*) FROM questions"
    ).fetchone()[0]

    conn.close()

    return render_template(
        "dashboard.html",
        best=round(best, 2),
        attempts=attempts,
        total_questions=total_questions
    )


@app.route("/quiz")
@login_required
def quiz():
    """The quiz page — loads all questions."""
    conn = get_db()
    questions = conn.execute(
        "SELECT * FROM questions ORDER BY RANDOM()"
    ).fetchall()
    conn.close()

    # Convert Row objects to plain dicts for JSON serialisation in template
    q_list = [dict(q) for q in questions]
    return render_template("quiz.html", questions=q_list,
                           total=len(q_list))


@app.route("/submit", methods=["POST"])
@login_required
def submit():
    """
    Receives answers as JSON, calculates score, saves result.
    Returns JSON with score, total, percentage.
    """
    data       = request.get_json()
    answers    = data.get("answers", {})    # {question_id: selected_option}
    time_taken = data.get("time_taken", 0)  # seconds

    conn = get_db()
    questions = conn.execute("SELECT id, correct_option FROM questions").fetchall()

    score = 0
    for q in questions:
        qid = str(q["id"])
        if answers.get(qid, "").upper() == q["correct_option"].upper():
            score += 1

    total      = len(questions)
    percentage = round((score / total) * 100, 2) if total > 0 else 0

    # Save result
    conn.execute(
        "INSERT INTO results (user_id, score, total, percentage, time_taken) "
        "VALUES (?, ?, ?, ?, ?)",
        (session["user_id"], score, total, percentage, time_taken)
    )
    conn.commit()
    conn.close()

    return jsonify({
        "score":      score,
        "total":      total,
        "percentage": percentage,
        "time_taken": time_taken
    })


@app.route("/result")
@login_required
def result():
    """Result page — reads last result from session query param."""
    return render_template("result.html")


# ─────────────────────────────────────────────
#  Routes — Leaderboard
# ─────────────────────────────────────────────
@app.route("/leaderboard")
@login_required
def leaderboard():
    """Top scores across all users."""
    conn = get_db()
    rows = conn.execute("""
        SELECT u.username,
               MAX(r.score)      AS best_score,
               r.total,
               MAX(r.percentage) AS best_pct,
               COUNT(r.id)       AS attempts
        FROM results r
        JOIN users u ON u.id = r.user_id
        GROUP BY r.user_id
        ORDER BY best_pct DESC
        LIMIT 10
    """).fetchall()
    conn.close()

    board = [dict(r) for r in rows]
    # Add rank
    for i, row in enumerate(board, 1):
        row["rank"] = i

    return render_template("leaderboard.html", board=board,
                           current_user=session.get("username"))


# ─────────────────────────────────────────────
#  API — user history (optional AJAX endpoint)
# ─────────────────────────────────────────────
@app.route("/api/history")
@login_required
def api_history():
    """Return last 5 results of logged-in user as JSON."""
    conn = get_db()
    rows = conn.execute(
        "SELECT score, total, percentage, time_taken, attempted_at "
        "FROM results WHERE user_id = ? ORDER BY attempted_at DESC LIMIT 5",
        (session["user_id"],)
    ).fetchall()
    conn.close()
    return jsonify([dict(r) for r in rows])


# ─────────────────────────────────────────────
#  Error Handlers
# ─────────────────────────────────────────────
@app.errorhandler(404)
def page_not_found(e):
    return render_template("404.html"), 404


@app.errorhandler(500)
def internal_error(e):
    return render_template("404.html", error="Internal Server Error"), 500


# ─────────────────────────────────────────────
#  Startup
# ─────────────────────────────────────────────
if __name__ == "__main__":
    init_db()                               # create tables & seed data
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)
