from flask import Flask, request, jsonify
from flask_cors import CORS
import datetime

app = Flask(__name__)
# Enable CORS for all routes
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Mock Data
users = [
    {"id": 1, "username": "ashritha", "email": "ashritha@test.com", "password": "password123", "role": "ADMIN"},
    {"id": 2, "username": "sweety", "email": "sweety@test.com", "password": "password123", "role": "ADMIN"},
]
projects = [
    {"id": 1, "name": "Q2 Marketing Campaign", "description": "Quarterly marketing plan", "admin": users[0]}
]
tasks = [
    {"id": 1, "title": "Draft Social Media Copy", "description": "Prepare copy for Twitter and LinkedIn", "status": "PENDING", "dueDate": "2024-06-01", "project": projects[0], "assignedUserId": 1}
]

@app.route('/api/auth/signup', methods=['POST'])
def signup():
    data = request.json
    if any(u['username'] == data['username'] for u in users):
        return jsonify({"message": "Error: Username is already taken!"}), 400
    
    new_user = {
        "id": len(users) + 1,
        "username": data['username'],
        "email": data['email'],
        "password": data['password'],
        "role": data.get('role', 'MEMBER')
    }
    users.append(new_user)
    return jsonify({"message": "User registered successfully!"}), 201

@app.route('/api/auth/signin', methods=['POST'])
def signin():
    data = request.json
    user = next((u for u in users if u['username'] == data['username'] and u['password'] == data['password']), None)
    if user:
        return jsonify({
            "token": "mock-jwt-token",
            "id": user['id'],
            "username": user['username'],
            "email": user['email'],
            "role": user['role']
        }), 200
    return jsonify({"message": "Invalid credentials"}), 401

@app.route('/api/dashboard/stats', methods=['GET'])
def get_stats():
    return jsonify({
        "stats": {
            "totalTasks": len(tasks),
            "completedTasks": len([t for t in tasks if t['status'] == 'COMPLETED']),
            "pendingTasks": len([t for t in tasks if t['status'] == 'PENDING']),
            "overdueTasks": 0
        },
        "latestTasks": tasks[:5]
    })

@app.route('/api/projects', methods=['GET', 'POST'])
def handle_projects():
    if request.method == 'POST':
        data = request.json
        new_project = {
            "id": len(projects) + 1,
            "name": data['name'],
            "description": data.get('description', ''),
            "admin": users[0] # Mock admin
        }
        projects.append(new_project)
        return jsonify(new_project), 201
    return jsonify(projects)

@app.route('/api/tasks/my', methods=['GET'])
def get_my_tasks():
    return jsonify(tasks)

@app.route('/api/tasks', methods=['POST'])
def create_task():
    data = request.json
    new_task = {
        "id": len(tasks) + 1,
        "title": data['title'],
        "description": data.get('description', ''),
        "status": "PENDING",
        "dueDate": data.get('dueDate', ''),
        "project": next((p for p in projects if p['id'] == int(data['projectId'])), projects[0])
    }
    tasks.append(new_task)
    return jsonify(new_task), 201

@app.route('/api/tasks/<int:task_id>/status', methods=['PATCH'])
def update_status(task_id):
    data = request.json
    task = next((t for t in tasks if t['id'] == task_id), None)
    if task:
        task['status'] = data['status']
        return jsonify(task), 200
    return jsonify({"message": "Task not found"}), 404

if __name__ == '__main__':
    # Run on port 8080
    app.run(debug=True, port=8080)
