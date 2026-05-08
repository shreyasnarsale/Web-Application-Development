# Cloud Calculator (Flask + Google App Engine)

A simple cloud-ready calculator web app built with Python and Flask.

## Project Files

- `main.py`: Flask backend app with routes, validation, and calculation logic.
- `templates/index.html`: Web interface and JavaScript for dynamic result updates.
- `app.yaml`: Google App Engine deployment configuration.
- `requirements.txt`: Python dependencies for local run and deployment.

## 1) Install Python (Windows)

1. Go to: https://www.python.org/downloads/
2. Download Python 3.11+ installer.
3. Run installer and enable **Add Python to PATH**.
4. Verify installation:

```bash
python --version
pip --version
```

## 2) Install Google Cloud SDK

1. Go to: https://cloud.google.com/sdk/docs/install
2. Download and install Google Cloud SDK for Windows.
3. Open a new terminal and initialize:

```bash
gcloud init
```

4. Authenticate and select your Google Cloud project.

## 3) Set Up and Run Locally

From this project folder:

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

Open in browser:

- http://127.0.0.1:8080

## 4) Deploy to Google App Engine

1. Ensure App Engine is enabled for your project:

```bash
gcloud app create --region=us-central
```

2. Deploy app:

```bash
gcloud app deploy
```

3. Open deployed app:

```bash
gcloud app browse
```

## 5) How It Works

- Enter two numbers on the page.
- Click one of the operation buttons (Add, Subtract, Multiply, Divide).
- JavaScript handles calculator input and computation directly in the browser.
- Validation is applied for invalid input and division by zero.
- Result or validation error is shown immediately on the same page.

## Input Validation Handled

- Empty fields
- Non-numeric input
- Unsupported operations
- Division by zero

## Expected Output (Screenshot Descriptions)

1. Home screen:
   - Card titled "Cloud Calculator"
   - Two numeric input fields
   - Four buttons: Add (+), Subtract (-), Multiply (x), Divide (/)

2. Successful result example:
   - Inputs: `10` and `5`
   - Click: `Multiply (x)`
   - Output shown in green text: `Result: 50`

3. Validation error example:
   - Inputs: `10` and `0`
   - Click: `Divide (/)`
   - Output shown in red text: `Division by zero is not allowed.`
