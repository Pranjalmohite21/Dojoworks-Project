from flask import Blueprint,request,jsonify
from .database import db_connection

routes=Blueprint("routes",__name__)


@routes.route("/api/projects", methods=["POST"])
def create_project():

    data = request.get_json()

    title = data.get("title")
    description = data.get("description")
    url = data.get("url")

    # Server-side validation
    if not title or not description or not url:
        return jsonify({"error": "All fields are required"}), 400

    conn = db_connection()
    cur = conn.cursor()

    cur.execute("""
        INSERT INTO projects (title, description, url)
        VALUES (?, ?, ?)
    """, (title, description, url))

    conn.commit()
    project_id = cur.lastrowid
    conn.close()

    return jsonify({
        "message": "Project submitted successfully",
        "id": project_id,
        "status": "Pending"
    }), 201


@routes.route("/api/projects/<int:project_id>/review", methods=["PATCH"])
def review_project(project_id):

    data = request.get_json()

    status = data.get("status")
    feedback = data.get("feedback", "")

    # Validate status
    if status not in ["Approved", "Changes Requested"]:
        return jsonify({"error": "Invalid review status"}), 400

    # Feedback is mandatory when requesting changes
    if status == "Changes Requested" and not feedback.strip():
        return jsonify({"error": "Feedback is required"}), 400

    conn = db_connection()
    cur = conn.cursor()

    # Check whether project exists
    cur.execute("SELECT * FROM Projects WHERE id = ?", (project_id,))
    project = cur.fetchone()

    if project is None:
        conn.close()
        return jsonify({"error": "Project not found"}), 404

    # Update project status and feedback
    cur.execute("""
        UPDATE Projects
        SET status = ?, feedback = ?
        WHERE id = ?
    """, (status, feedback, project_id))

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Project reviewed successfully",
        "status": status,
        "feedback": feedback
    }), 200


@routes.route("/api/projects", methods=["GET"])
def get_projects():
    conn = db_connection()
    cur = conn.cursor()

    cur.execute("SELECT * FROM Projects")
    projects = cur.fetchall()

    conn.close()

    result = []

    for project in projects:
        result.append({
            "id": project["id"],
            "title": project["title"],
            "description": project["description"],
            "url": project["url"],
            "status": project["status"],
            "feedback": project["feedback"]
        })

    return jsonify(result), 200