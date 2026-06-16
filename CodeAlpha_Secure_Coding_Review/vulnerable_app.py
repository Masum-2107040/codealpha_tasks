# vulnerable_app.py
from flask import Flask, request, render_template_string
import sqlite3

app = Flask(__name__)
SECRET_KEY = "super_secret_key_123" # Hardcoded secret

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
    conn = get_db_connection()
    # Vulnerability 1: SQL Injection
    query = f"SELECT * FROM users WHERE username = '{username}'"
    user = conn.execute(query).fetchone()
    conn.close()

    if user:
        # Vulnerability 2: Cross-Site Scripting (XSS)
        return render_template_string(f"<h1>Welcome, {user['username']}!</h1><p>Email: {user['email']}</p>")
    else:
        # Vulnerability 2: XSS via unescaped input reflection
        return render_template_string(f"<h1>User {username} not found.</h1>")

if __name__ == '__main__':
    # Vulnerability 3: Debug mode enabled in production
    app.run(debug=True, host='0.0.0.0')
