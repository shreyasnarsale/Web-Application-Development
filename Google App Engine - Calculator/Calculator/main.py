from datetime import datetime, timezone
from uuid import uuid4

from flask import Flask, jsonify, render_template, request

app = Flask(__name__)

VALID_OPERATIONS = {"add", "subtract", "multiply", "divide"}
OP_SYMBOLS = {"add": "+", "subtract": "-", "multiply": "x", "divide": "/"}
MAX_HISTORY = 25
CALC_HISTORY = []


def parse_number(value, field_name):
    if value is None:
        raise ValueError(f"{field_name} is required.")

    text = str(value).strip()
    if text == "":
        raise ValueError(f"{field_name} cannot be empty.")

    try:
        return float(text)
    except ValueError as exc:
        raise ValueError(f"{field_name} must be a valid number.") from exc


def format_result(value):
    return int(value) if float(value).is_integer() else value


def create_base_response():
    return {
        "requestId": str(uuid4()),
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "clientIp": request.headers.get("X-Forwarded-For", request.remote_addr),
    }


def add_history_entry(entry):
    CALC_HISTORY.insert(0, entry)
    if len(CALC_HISTORY) > MAX_HISTORY:
        CALC_HISTORY.pop()


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/history", methods=["GET"])
def get_history():
    return jsonify({
        "meta": create_base_response(),
        "count": len(CALC_HISTORY),
        "history": CALC_HISTORY,
    })


@app.route("/calculate", methods=["POST"])
def calculate():
    meta = create_base_response()
    payload = request.get_json(silent=True) or request.form

    num1_raw = payload.get("num1")
    num2_raw = payload.get("num2")
    operation = str(payload.get("operation", "")).strip().lower()

    if operation not in VALID_OPERATIONS:
        return jsonify({"meta": meta, "error": "Please choose a valid operation."}), 400

    try:
        num1 = parse_number(num1_raw, "First number")
        num2 = parse_number(num2_raw, "Second number")
    except ValueError as err:
        return jsonify({"meta": meta, "error": str(err)}), 400

    if operation == "add":
        result = num1 + num2
    elif operation == "subtract":
        result = num1 - num2
    elif operation == "multiply":
        result = num1 * num2
    else:
        if num2 == 0:
            return jsonify({"meta": meta, "error": "Division by zero is not allowed."}), 400
        result = num1 / num2

    final_result = format_result(result)
    history_entry = {
        "num1": num1,
        "num2": num2,
        "operation": operation,
        "expression": f"{num1} {OP_SYMBOLS[operation]} {num2}",
        "result": final_result,
        "timestamp": meta["timestamp"],
        "requestId": meta["requestId"],
    }
    add_history_entry(history_entry)

    return jsonify({
        "meta": meta,
        "input": {"num1": num1, "num2": num2, "operation": operation},
        "expression": history_entry["expression"],
        "result": final_result,
        "historyCount": len(CALC_HISTORY),
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8080, debug=True)
