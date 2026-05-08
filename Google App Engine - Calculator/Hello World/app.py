from flask import Flask, render_template
from datetime import datetime

# Initialize the Flask application
app = Flask(__name__)

# -----------------------------------------------
# Route: Home Page  →  /
# Displays Hello World, Welcome message, and Date/Time
# -----------------------------------------------
@app.route('/')
def index():
    """Main route – renders the Hello World page with current date & time."""
    now = datetime.now()
    current_date = now.strftime("%A, %B %d, %Y")       # e.g. Friday, May 08, 2026
    current_time = now.strftime("%I:%M:%S %p")          # e.g. 11:15:37 PM
    current_year = now.year

    return render_template(
        'index.html',
        current_date=current_date,
        current_time=current_time,
        current_year=current_year
    )

# -----------------------------------------------
# Route: About Page  →  /about
# Simple about/info page to demonstrate routing
# -----------------------------------------------
@app.route('/about')
def about():
    """About route – demonstrates multiple Flask routes."""
    return render_template('about.html')

# -----------------------------------------------
# Entry Point
# -----------------------------------------------
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
