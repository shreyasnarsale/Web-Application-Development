from flask import Flask, render_template, request, jsonify
import requests
import os
from datetime import datetime

app = Flask(__name__)

def get_icon(wmo_code, is_day=1):
    if wmo_code == 0: return "01d" if is_day else "01n"
    elif wmo_code in [1, 2]: return "02d" if is_day else "02n"
    elif wmo_code == 3: return "04d" if is_day else "04n"
    elif wmo_code in [45, 48]: return "50d" if is_day else "50n"
    elif wmo_code in [51, 53, 55, 56, 57]: return "09d" if is_day else "09n"
    elif wmo_code in [61, 63, 65, 66, 67, 80, 81, 82]: return "10d" if is_day else "10n"
    elif wmo_code in [71, 73, 75, 77, 85, 86]: return "13d" if is_day else "13n"
    elif wmo_code in [95, 96, 99]: return "11d" if is_day else "11n"
    return "01d"

def get_description(wmo_code):
    descriptions = {
        0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
        45: "Fog", 48: "Depositing rime fog", 51: "Light drizzle", 53: "Moderate drizzle", 55: "Dense drizzle",
        56: "Light freezing drizzle", 57: "Dense freezing drizzle", 61: "Slight rain", 63: "Moderate rain",
        65: "Heavy rain", 66: "Light freezing rain", 67: "Heavy freezing rain", 71: "Slight snow fall",
        73: "Moderate snow fall", 75: "Heavy snow fall", 77: "Snow grains", 80: "Slight rain showers",
        81: "Moderate rain showers", 82: "Violent rain showers", 85: "Slight snow showers", 86: "Heavy snow showers",
        95: "Thunderstorm", 96: "Thunderstorm with slight hail", 99: "Thunderstorm with heavy hail"
    }
    return descriptions.get(wmo_code, "Unknown")

@app.route('/')
def index():
    """Render the main application page."""
    return render_template('index.html')

@app.route('/api/weather', methods=['GET'])
def get_weather():
    """
    API endpoint to fetch weather data from Open-Meteo.
    Expects a 'city' query parameter.
    """
    city = request.args.get('city')
    
    if not city:
        return jsonify({"error": "City parameter is required"}), 400

    try:
        # 1. Geocoding API to get latitude and longitude
        geo_url = f"https://geocoding-api.open-meteo.com/v1/search?name={city}&count=1&language=en&format=json"
        geo_response = requests.get(geo_url)
        geo_data = geo_response.json()

        if not geo_data.get('results'):
            return jsonify({"error": "City not found"}), 404

        location = geo_data['results'][0]
        lat = location['latitude']
        lon = location['longitude']
        city_name = location['name']
        country = location.get('country_code', '')

        # 2. Forecast API to get current weather and daily forecast
        forecast_url = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto"
        forecast_response = requests.get(forecast_url)
        forecast_data = forecast_response.json()

        if forecast_response.status_code != 200:
            return jsonify({"error": "Failed to fetch forecast data"}), forecast_response.status_code

        current = forecast_data['current']
        daily = forecast_data['daily']

        result = {
            "current": {
                "city": city_name,
                "country": country,
                "temp": round(current['temperature_2m']),
                "humidity": current['relative_humidity_2m'],
                "wind_speed": current['wind_speed_10m'],
                "pressure": current['surface_pressure'],
                "description": get_description(current['weather_code']),
                "icon": get_icon(current['weather_code'], current.get('is_day', 1)),
                "dt": int(datetime.now().timestamp())
            },
            "forecast": []
        }

        # Open-Meteo returns daily data in arrays. We need to zip them.
        for i in range(1, min(6, len(daily['time']))):
            date_txt = daily['time'][i]
            temp_max = daily['temperature_2m_max'][i]
            temp_min = daily['temperature_2m_min'][i]
            # Average temp for the day
            avg_temp = round((temp_max + temp_min) / 2)
            wmo_code = daily['weather_code'][i]
            
            result["forecast"].append({
                "date": date_txt,
                "temp": avg_temp,
                "icon": get_icon(wmo_code, 1), # Daily forecast always uses day icon
                "description": get_description(wmo_code)
            })

        return jsonify(result)

    except requests.exceptions.RequestException:
        return jsonify({"error": "Failed to connect to the weather service."}), 503

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
