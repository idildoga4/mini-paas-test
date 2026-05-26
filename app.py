from flask import Flask, jsonify
import os
import socket
from datetime import datetime
import platform
import time

app = Flask(__name__)

START_TIME = time.time()

DEPLOY_TIME = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

APP_VERSION = os.environ.get("APP_VERSION", "1.0.0")

ENVIRONMENT = os.environ.get("ENV", "development")

@app.route("/")
def home():
    hostname = socket.gethostname()

    uptime_seconds = int(time.time() - START_TIME)

    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <title>Mini PaaS - Demo App</title>

        <style>

            body {{
                font-family: Segoe UI, sans-serif;
                background: #0f172a;
                color: white;
                margin: 0;
                padding: 40px;
            }}

            h1 {{
                color: #00c28b;
                text-align: center;
                margin-bottom: 40px;
            }}

            .grid {{
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 20px;
            }}

            .card {{
                background: #1e293b;
                padding: 25px;
                border-radius: 16px;
                border: 1px solid #334155;
            }}

            .title {{
                color: #94a3b8;
                font-size: 0.9rem;
                margin-bottom: 10px;
            }}

            .value {{
                font-size: 1.3rem;
                font-weight: bold;
                color: white;
                word-break: break-word;
            }}

            .status {{
                color: #00c28b;
            }}

        </style>
    </head>

    <body>

        <h1>🚀 Mini PaaS Deployment Dashboard</h1>

        <div class="grid">

            <div class="card">
                <div class="title">Application Status</div>
                <div class="value status">Running</div>
            </div>

            <div class="card">
                <div class="title">Container Hostname</div>
                <div class="value">{hostname}</div>
            </div>

            <div class="card">
                <div class="title">Deploy Time</div>
                <div class="value">{DEPLOY_TIME}</div>
            </div>

            <div class="card">
                <div class="title">Uptime</div>
                <div class="value">{uptime_seconds} sec</div>
            </div>

            <div class="card">
                <div class="title">Environment</div>
                <div class="value">{ENVIRONMENT}</div>
            </div>

            <div class="card">
                <div class="title">Application Version</div>
                <div class="value">{APP_VERSION}</div>
            </div>

            <div class="card">
                <div class="title">Python Version</div>
                <div class="value">{platform.python_version()}</div>
            </div>

            <div class="card">
                <div class="title">Platform</div>
                <div class="value">{platform.system()}</div>
            </div>

        </div>

    </body>
    </html>
    """

@app.route("/health")
def health():
    
    return jsonify({
        "status": "healthy",
        "hostname": socket.gethostname(),
        "environment": ENVIRONMENT,
        "version": APP_VERSION,
        "uptime_seconds": int(time.time() - START_TIME)
    })

@app.route("/api/info")
def info():

    return jsonify({
        "application": "MiniPaasTest",
        "status": "running",
        "hostname": socket.gethostname(),
        "environment": ENVIRONMENT,
        "version": APP_VERSION,
        "deploy_time": DEPLOY_TIME,
        "uptime_seconds": int(time.time() - START_TIME),
        "python_version": platform.python_version(),
        "platform": platform.system()
    })

if __name__ == "__main__":

    port = int(os.environ.get("PORT", 80))
    
    app.run(host="0.0.0.0", port=port, debug=False)
