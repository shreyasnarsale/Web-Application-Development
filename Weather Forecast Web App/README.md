# 🌤️ Weather Forecast Web Application (Cloud Computing Mini Project)

This repository contains the complete source code and documentation for the **Weather Forecast Web Application** mini-project, developed using Python Flask (Backend) and HTML/CSS/JavaScript (Frontend). It is designed to be deployed on a Cloud Platform as a Service (PaaS).

---

## 📑 Table of Contents
1. [Project Overview](#-project-overview)
2. [Features](#-features)
3. [Technology Stack](#-technology-stack)
4. [Step-by-Step Implementation](#-step-by-step-implementation)
5. [Deployment Procedure (PaaS)](#-deployment-procedure-paas)
6. [Output & Screenshots Explanation](#-output--screenshots-explanation)
7. [Viva Questions & Answers](#-viva-questions--answers)
8. [Conclusion](#-conclusion)

---

## 🚀 Project Overview
The Weather Forecast Web Application allows users to search for a city and instantly retrieve real-time weather conditions, including temperature, humidity, wind speed, pressure, and a 5-day forecast. The application leverages a free third-party API (Open-Meteo) and is designed to demonstrate Cloud Computing principles by deploying the backend via a PaaS model.

---

## ✨ Features
- **Real-Time Data Search:** Get live weather data by city name.
- **Detailed Metrics:** Displays temperature (°C), humidity (%), wind speed (m/s), and pressure (hPa).
- **5-Day Forecast:** Shows daily weather predictions for the next 5 days.
- **Dynamic UI:** Responsive glassmorphism design with dynamic weather icons.
- **Error Handling:** Gracefully handles invalid city names and network issues.
- **Loading Animations:** Enhances user experience during API calls.

---

## 🛠 Technology Stack
- **Frontend:** HTML5, CSS3, JavaScript, Bootstrap 5.
- **Backend:** Python, Flask framework.
- **API Integration:** Open-Meteo API (No API key required).
- **Cloud Deployment:** Google App Engine / Render / Heroku / Railway (PaaS).

---

## 📝 Step-by-Step Implementation

### Local Setup
1. **Clone or Download the Repository:**
   Extract the files into a new folder named `Weather-App`.
2. **Set up Virtual Environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate
   ```
3. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```
4. **Run the Application:**
   ```bash
   python app.py
   ```
5. **View Output:** Open your browser and go to `http://localhost:5000`.

---

## ☁️ Deployment Procedure (PaaS)

This project includes configuration files to deploy on popular PaaS providers. 

### Option 1: Deploying on Render (Recommended & Free)
1. Push your project code to a GitHub repository.
2. Sign in to [Render.com](https://render.com/).
3. Click **New +** and select **Web Service**.
4. Connect your GitHub repository.
5. Configuration:
   - **Environment:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app` (This uses the `Procfile`)
6. Go to the **Environment** tab and add an Environment Variable:
   - Key: `OPENWEATHER_API_KEY`
   - Value: `[Your actual API key]`
7. Click **Create Web Service**. Wait 2-3 minutes for deployment to finish. 
8. Access your live app via the provided `.onrender.com` URL.

### Option 2: Deploying on Google App Engine
1. Install the [Google Cloud SDK](https://cloud.google.com/sdk/docs/install).
2. Open your terminal in the project directory.
3. Initialize the project: `gcloud init`
4. Update the `app.yaml` file to include your actual API key under `env_variables` (Note: for public repos, use GCP Secret Manager instead).
5. Deploy the app: `gcloud app deploy`
6. Open the app: `gcloud app browse`

---

## 🖼 Output & Screenshots Explanation

When documenting your project for college submission, include the following screenshots:

1. **Homepage / Search Interface:**
   - *Description:* Shows the initial state of the app with a clean gradient background, a central glassmorphism card, and a search bar prompting the user to enter a city name.
2. **Current Weather View:**
   - *Description:* Displays successfully fetched real-time data for a searched city (e.g., "London, GB"). It highlights the current date, large temperature text, weather icon, and detailed cards for Humidity, Wind Speed, and Pressure below.
3. **5-Day Forecast View:**
   - *Description:* Shows a horizontal grid containing 5 cards, each representing a future date with its corresponding expected temperature and weather icon.
4. **Error Handling View:**
   - *Description:* Shows the red alert banner triggered when a user searches for an invalid city name (e.g., "XYZ123"), displaying "City not found" gracefully without crashing the application.

---

## 🎓 Viva Questions & Answers

**Q1: What is PaaS in Cloud Computing?**
*Answer:* Platform as a Service (PaaS) is a cloud computing model that provides a complete deployment and development environment in the cloud. It allows developers to build, run, and manage web applications without the complexity of building and maintaining the underlying infrastructure (servers, OS, storage).

**Q2: Why did we use Flask for this project?**
*Answer:* Flask is a lightweight, beginner-friendly Python web framework. It is perfect for microservices and mini-projects because it requires minimal boilerplate code, handles routing easily, and integrates seamlessly with APIs using the `requests` library.

**Q3: Explain the role of the API in this application.**
*Answer:* The Open-Meteo API acts as the data provider. Our Flask backend first geocodes the requested city, then sends an HTTP GET request to the forecast API. The API processes this, retrieves real-time meteorological data from its servers, and returns it to our backend in JSON format.

**Q4: What is the purpose of `requirements.txt`?**
*Answer:* It lists all the Python libraries and their specific versions needed to run the application (e.g., `Flask`, `requests`, `gunicorn`). Cloud platforms read this file to install the exact dependencies to ensure the app works in the cloud exactly as it does locally.

**Q5: What is Gunicorn and why is it in the `Procfile`?**
*Answer:* Gunicorn is a Python WSGI HTTP Server. While Flask has a built-in server, it is meant only for local development. Gunicorn handles multiple concurrent requests efficiently and securely, making it necessary for production deployment on platforms like Render or Heroku.

**Q6: Why fetch the API data via the Flask backend instead of directly from JavaScript in the frontend?**
*Answer:* Security. If we called the API directly from JavaScript, our private API Key would be exposed in the browser's source code, allowing anyone to steal and use our quota. By calling it from the backend, the API key remains securely hidden on the server.

---

## 🏁 Conclusion

This mini-project successfully demonstrates the integration of third-party APIs with a Python backend and a responsive frontend UI. By containerizing and deploying the application onto a Cloud PaaS provider, it showcases core Cloud Computing concepts, including scalability, environment configuration, and seamless deployment workflows. 

*Developed as a Cloud Computing Mini Project.*
