from flask import Flask, render_template, request, jsonify
import requests
import os

# Initialize the Flask application
app = Flask(__name__)

# -------------------------------------------------------
# Free Currency API Configuration
# Using exchangerate-api.com (Free Tier: 1500 req/month)
# No API key required for the open endpoint
# -------------------------------------------------------
BASE_URL = "https://api.exchangerate-api.com/v4/latest/"

# -------------------------------------------------------
# List of supported currency codes with country names
# -------------------------------------------------------
CURRENCIES = {
    "USD": "US Dollar",
    "EUR": "Euro",
    "GBP": "British Pound",
    "INR": "Indian Rupee",
    "JPY": "Japanese Yen",
    "AUD": "Australian Dollar",
    "CAD": "Canadian Dollar",
    "CHF": "Swiss Franc",
    "CNY": "Chinese Yuan",
    "SGD": "Singapore Dollar",
    "AED": "UAE Dirham",
    "SAR": "Saudi Riyal",
    "HKD": "Hong Kong Dollar",
    "KRW": "South Korean Won",
    "MXN": "Mexican Peso",
    "BRL": "Brazilian Real",
    "ZAR": "South African Rand",
    "NOK": "Norwegian Krone",
    "SEK": "Swedish Krona",
    "NZD": "New Zealand Dollar",
    "THB": "Thai Baht",
    "MYR": "Malaysian Ringgit",
    "IDR": "Indonesian Rupiah",
    "PKR": "Pakistani Rupee",
    "BDT": "Bangladeshi Taka",
    "RUB": "Russian Ruble",
    "TRY": "Turkish Lira",
    "EGP": "Egyptian Pound",
}


# -------------------------------------------------------
# Route: Home Page
# Renders the main index.html template
# -------------------------------------------------------
@app.route("/")
def index():
    """Render the main currency converter page."""
    return render_template("index.html", currencies=CURRENCIES)


# -------------------------------------------------------
# Route: Convert Currency (API Endpoint)
# Accepts: amount, from_currency, to_currency
# Returns: JSON with converted amount and exchange rate
# -------------------------------------------------------
@app.route("/convert", methods=["POST"])
def convert():
    """
    Handle currency conversion requests.
    Fetches real-time exchange rate from external API
    and returns the converted amount as JSON.
    """
    try:
        # --- Step 1: Extract form data from request ---
        amount_str = request.form.get("amount", "").strip()
        from_currency = request.form.get("from_currency", "").strip().upper()
        to_currency = request.form.get("to_currency", "").strip().upper()

        # --- Step 2: Validate inputs ---
        # Check if any field is empty
        if not amount_str or not from_currency or not to_currency:
            return jsonify({
                "success": False,
                "error": "All fields are required. Please fill in all inputs."
            }), 400

        # Check if amount is a valid number
        try:
            amount = float(amount_str)
        except ValueError:
            return jsonify({
                "success": False,
                "error": "Invalid amount. Please enter a valid numeric value."
            }), 400

        # Check if amount is positive
        if amount <= 0:
            return jsonify({
                "success": False,
                "error": "Amount must be greater than zero."
            }), 400

        # Check if currencies are valid
        if from_currency not in CURRENCIES or to_currency not in CURRENCIES:
            return jsonify({
                "success": False,
                "error": "Invalid currency selected. Please choose from the list."
            }), 400

        # --- Step 3: Handle same currency conversion ---
        if from_currency == to_currency:
            return jsonify({
                "success": True,
                "converted_amount": round(amount, 2),
                "exchange_rate": 1.0,
                "from_currency": from_currency,
                "to_currency": to_currency,
                "from_name": CURRENCIES[from_currency],
                "to_name": CURRENCIES[to_currency],
            })

        # --- Step 4: Fetch exchange rate from API ---
        api_url = f"{BASE_URL}{from_currency}"
        response = requests.get(api_url, timeout=10)

        # Check if API response is successful
        if response.status_code != 200:
            return jsonify({
                "success": False,
                "error": f"Failed to fetch exchange rates. API returned status {response.status_code}."
            }), 502

        # --- Step 5: Parse the API response ---
        data = response.json()
        rates = data.get("rates", {})

        # Check if the target currency rate exists
        if to_currency not in rates:
            return jsonify({
                "success": False,
                "error": f"Exchange rate for {to_currency} not found."
            }), 404

        # --- Step 6: Calculate converted amount ---
        exchange_rate = rates[to_currency]
        converted_amount = round(amount * exchange_rate, 2)

        # --- Step 7: Return successful response ---
        return jsonify({
            "success": True,
            "converted_amount": converted_amount,
            "exchange_rate": round(exchange_rate, 6),
            "from_currency": from_currency,
            "to_currency": to_currency,
            "from_name": CURRENCIES[from_currency],
            "to_name": CURRENCIES[to_currency],
        })

    except requests.exceptions.ConnectionError:
        # Network connectivity error
        return jsonify({
            "success": False,
            "error": "Network error! Unable to reach the exchange rate server. Please check your internet connection."
        }), 503

    except requests.exceptions.Timeout:
        # API request timed out
        return jsonify({
            "success": False,
            "error": "Request timed out! The exchange rate server is taking too long. Please try again."
        }), 504

    except requests.exceptions.RequestException as e:
        # Any other request-related error
        return jsonify({
            "success": False,
            "error": f"API request failed: {str(e)}"
        }), 500

    except Exception as e:
        # Catch any unexpected server-side errors
        return jsonify({
            "success": False,
            "error": f"An unexpected server error occurred: {str(e)}"
        }), 500


# -------------------------------------------------------
# Route: Health Check (useful for PaaS platforms)
# -------------------------------------------------------
@app.route("/health")
def health():
    """Health check endpoint for PaaS monitoring."""
    return jsonify({"status": "healthy", "app": "Currency Converter"}), 200


# -------------------------------------------------------
# Entry Point - Run the Flask Development Server
# PORT is read from environment variable (required by PaaS)
# -------------------------------------------------------
if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    # Debug=False for production; True only for local development
    app.run(host="0.0.0.0", port=port, debug=False)
