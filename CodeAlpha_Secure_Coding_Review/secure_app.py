# secure_app.py
from flask import Flask, request, render_template_string
from markupsafe import escape
import sqlite3
import os

app = Flask(__name__)
# Remediation: Use environment variables for sensitive data
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'default-dev-key')

def get_db_connection():
    conn = sqlite3.connect('database.db')
    conn.row_factory = sqlite3.Row
    return conn

@app.route('/')
def home():
    return "Welcome to the User Directory!"

@app.route('/user')
def get_user():
    username = request.args.get('username')
    if not username:
        return "Please provide a username."
        
    conn = get_db_connection()
    # Remediation 1: Parameterized Query to prevent SQL Injection
    query = "SELECT * FROM users WHERE username = ?"
    user = conn.execute(query, (username,)).fetchone()
    conn.close()

    if user:
        # Remediation 2: Escaping user input to prevent XSS
        safe_username = escape(user['username'])
        safe_email = escape(user['email'])
        # Using safely escaped template rendering
        return render_template_string(f"<h1>Welcome, {safe_username}!</h1><p>Email: {safe_email}</p>")
    else:
        safe_username = escape(username)
        return render_template_string(f"<h1>User {safe_username} not found.</h1>")

if __name__ == '__main__':
    # Remediation 3: Disable debug mode for production environments
    debug_mode = os.environ.get('FLASK_DEBUG', 'False').lower() in ['true', '1', 't']
    app.run(debug=debug_mode, host='0.0.0.0')
