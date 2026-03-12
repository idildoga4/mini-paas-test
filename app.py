from flask import Flask, jsonify
import os
import socket

app = Flask(__name__)

@app.route("/")
def home():
    return """

    
    <!DOCTYPE html>
    <html>
    <head>
        <title>Mini PaaS - Demo App</title>
        <style>
            body {
                font-family: Segoe UI, sans-serif;
                background: #0f172a;
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100vh;
                margin: 0;
            }
            .card {
                background: #1e293b;
                padding: 40px 60px;
                border-radius: 16px;
                text-align: center;
                border: 1px solid #334155;
            }
            h1 { color: #00c28b; font-size: 2rem; }
            .badge {
                background: #006fff;
                padding: 6px 16px;
                border-radius: 20px;
                font-size: 0.85rem;
                margin-top: 10px;
                display: inline-block;
            }
            .info { color: #94a3b8; margin-top: 20px; font-size: 0.9rem; }
        </style>
    </head>
    <body>
        <div class="card">
            <h1>🚀 Deploy Başarılı!</h1>
            <div class="badge">Mini PaaS ile yayınlandı</div>
            <div class="info">
                <p>Bu uygulama platformunuz tarafından otomatik olarak<br>
                klonlandı, build edildi ve deploy edildi.</p>
            </div>
        </div>
    </body>
    </html>
    """

@app.route("/health")
def health():
    """
    Sağlık kontrolü endpoint'i.
    Traefik veya monitoring sistemleri bu endpoint'i çağırarak
    uygulamanın ayakta olup olmadığını kontrol edebilir.
    """
    return jsonify({
        "status": "ok",
        "hostname": socket.gethostname()  # Container'ın adı
    })

if __name__ == "__main__":
    # 0.0.0.0 → container içindeki tüm ağ arayüzlerinden dinle
    # Sadece 127.0.0.1 yazsaydık container dışından erişilemezdi
    port = int(os.environ.get("PORT", 80))
    app.run(host="0.0.0.0", port=port, debug=False)
