"""
Student CGPA Calculator - Flask Backend
Cloud Computing Mini Project using PaaS
Author: Student Project
Description: A web application to calculate SGPA and CGPA based on
             credit-weighted grade points for multiple semesters.
"""

from flask import Flask, render_template, request, jsonify

# Initialize the Flask application
app = Flask(__name__)
app.secret_key = "cgpa_calculator_secret_key_2024"

# ─────────────────────────────────────────────
#  Grade Point Mapping (10-point scale)
# ─────────────────────────────────────────────
GRADE_POINTS = {
    "O":  10,   # Outstanding
    "A+":  9,   # Excellent
    "A":   8,   # Very Good
    "B+":  7,   # Good
    "B":   6,   # Above Average
    "C":   5,   # Average
    "D":   4,   # Pass
    "F":   0,   # Fail
}

# Grade classification thresholds
GRADE_CLASSIFICATIONS = [
    (9.0, 10.0, "Outstanding",          "badge-outstanding"),
    (8.0,  9.0, "Distinction",          "badge-distinction"),
    (7.0,  8.0, "First Class",          "badge-first"),
    (6.0,  7.0, "Second Class",         "badge-second"),
    (5.0,  6.0, "Pass",                 "badge-pass"),
    (0.0,  5.0, "Fail / Needs Improvement", "badge-fail"),
]


def classify_cgpa(cgpa: float) -> dict:
    """Return classification label and CSS badge class for a given CGPA."""
    for low, high, label, badge in GRADE_CLASSIFICATIONS:
        if low <= cgpa <= high:
            return {"label": label, "badge": badge}
    return {"label": "N/A", "badge": "badge-fail"}


def calculate_sgpa(subjects: list) -> dict:
    """
    Calculate SGPA for a single semester.

    Parameters:
        subjects (list): List of dicts with keys:
            - name       (str)
            - grade      (str)  e.g. "A+"
            - credits    (int/float)

    Returns:
        dict with sgpa, total_credits, total_grade_points, subjects_processed
    """
    total_credits = 0.0
    total_grade_points = 0.0
    processed = []

    for subj in subjects:
        name    = subj.get("name", "").strip()
        grade   = subj.get("grade", "").strip().upper()
        credits = subj.get("credits", 0)

        # Validate credit value
        try:
            credits = float(credits)
            if credits <= 0:
                return {"error": f"Credits for '{name}' must be a positive number."}
        except (ValueError, TypeError):
            return {"error": f"Invalid credit value for subject '{name}'."}

        # Validate grade
        if grade not in GRADE_POINTS:
            return {"error": f"Invalid grade '{grade}' for subject '{name}'. "
                             f"Allowed: {', '.join(GRADE_POINTS.keys())}"}

        grade_point   = GRADE_POINTS[grade]
        weighted      = grade_point * credits

        total_credits      += credits
        total_grade_points += weighted

        processed.append({
            "name":        name,
            "grade":       grade,
            "grade_point": grade_point,
            "credits":     credits,
            "weighted":    weighted,
        })

    if total_credits == 0:
        return {"error": "Total credits cannot be zero."}

    sgpa = round(total_grade_points / total_credits, 2)
    return {
        "sgpa":              sgpa,
        "total_credits":     total_credits,
        "total_grade_points": total_grade_points,
        "subjects":          processed,
    }


def calculate_cgpa(semesters: list) -> dict:
    """
    Calculate overall CGPA across multiple semesters.

    Parameters:
        semesters (list): Each element is a list of subject dicts (same as calculate_sgpa).

    Returns:
        dict with cgpa, semester_results, total_credits, classification
    """
    semester_results    = []
    grand_total_credits = 0.0
    grand_total_gp      = 0.0

    for idx, subjects in enumerate(semesters, start=1):
        result = calculate_sgpa(subjects)
        if "error" in result:
            return {"error": f"Semester {idx}: {result['error']}"}

        semester_results.append({
            "semester": idx,
            **result,
            "classification": classify_cgpa(result["sgpa"]),
        })

        grand_total_credits += result["total_credits"]
        grand_total_gp      += result["total_grade_points"]

    if grand_total_credits == 0:
        return {"error": "No valid data provided."}

    cgpa = round(grand_total_gp / grand_total_credits, 2)
    return {
        "cgpa":              cgpa,
        "semester_results":  semester_results,
        "total_credits":     grand_total_credits,
        "total_grade_points": grand_total_gp,
        "classification":    classify_cgpa(cgpa),
    }


# ─────────────────────────────────────────────
#  Routes
# ─────────────────────────────────────────────

@app.route("/")
def index():
    """Render the main calculator page."""
    return render_template("index.html", grade_points=GRADE_POINTS)


@app.route("/calculate", methods=["POST"])
def calculate():
    """
    API endpoint to calculate SGPA/CGPA.

    Expects JSON body:
    {
        "student_name": "...",
        "roll_number":  "...",
        "semesters": [
            [
                { "name": "Maths", "grade": "A+", "credits": 4 },
                ...
            ],
            ...
        ]
    }
    """
    try:
        data = request.get_json(force=True)

        student_name = data.get("student_name", "").strip()
        roll_number  = data.get("roll_number",  "").strip()
        semesters    = data.get("semesters", [])

        # ── Validate student info ──────────────────────
        if not student_name:
            return jsonify({"success": False, "error": "Student name is required."}), 400
        if not roll_number:
            return jsonify({"success": False, "error": "Roll number is required."}), 400
        if not semesters:
            return jsonify({"success": False, "error": "At least one semester is required."}), 400

        # ── Each semester must have at least one subject ──
        for i, sem in enumerate(semesters, start=1):
            if not isinstance(sem, list) or len(sem) == 0:
                return jsonify({"success": False,
                                "error": f"Semester {i} must have at least one subject."}), 400
            for subj in sem:
                if not subj.get("name", "").strip():
                    return jsonify({"success": False,
                                    "error": f"All subjects in Semester {i} must have a name."}), 400

        # ── Compute ────────────────────────────────────
        result = calculate_cgpa(semesters)
        if "error" in result:
            return jsonify({"success": False, "error": result["error"]}), 400

        return jsonify({
            "success":      True,
            "student_name": student_name,
            "roll_number":  roll_number,
            **result,
        })

    except Exception as exc:  # pragma: no cover
        return jsonify({"success": False, "error": f"Server error: {str(exc)}"}), 500


@app.route("/grades")
def grades():
    """Return the grade-point mapping as JSON (useful for frontend hints)."""
    return jsonify(GRADE_POINTS)


# ─────────────────────────────────────────────
#  Entry Point
# ─────────────────────────────────────────────
if __name__ == "__main__":
    # debug=True for local development only — disable in production
    app.run(debug=True, host="0.0.0.0", port=5000)
