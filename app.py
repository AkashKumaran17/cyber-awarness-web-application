# Minimal Chatbot API focusing on cyber threats and cyber laws
from flask import Flask, jsonify, request
from flask_cors import CORS
import ollama
import os

app = Flask(__name__, static_folder='dist', static_url_path='')
CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True)




def ask_cyber_law_bot(question):
    system_prompt = """
    You are CyberLawBot, an expert on Indian cyber laws.
    You provide accurate, concise, and practical answers about:
    - IT Act 2000 and its amendments
    - Cybercrimes (hacking, phishing, identity theft)
    - Legal consequences of online fraud, malware, ransomware
    - Data privacy and protection laws in India
    - Rules for social media, e-commerce, and online transactions
    - Reporting cybercrimes and filing complaints
    - Relevant sections and case examples
    Always answer according to current Indian laws and be precise.
    """
    response = ollama.chat(
        model="phi3",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": question}
        ]
    )
    # Be defensive in case the client returns a different shape
    try:
        return response["message"]["content"].strip()
    except Exception:
        # Fallback extraction attempts
        msg = response.get("message") if isinstance(response, dict) else None
        if isinstance(msg, dict):
            content = msg.get("content")
            if isinstance(content, str):
                return content.strip()
        resp = response.get("response") if isinstance(response, dict) else None
        if isinstance(resp, str):
            return resp.strip()
        return ""

@app.route('/api/chatbot', methods=['POST'])
def chatbot():
    try:
        data = request.get_json(silent=True) or {}
        user_message = data.get('message') or ''

        # Try dynamic answer via local model (Ollama). If it fails, fall back.
        try:
            ai = ask_cyber_law_bot(user_message)
            if isinstance(ai, str) and ai.strip():
                return jsonify({ 'response': ai.strip() })
        except Exception:
            pass

        # Minimal safe fallback when model is unavailable
        return jsonify({ 'response': "Sorry, I couldn't process that right now. Please try again." })
    except Exception:
        safe = (
            "I'm having trouble right now, but I can still help with cyber threats and laws. "
            "Ask about phishing, ransomware, passwords, VPNs, firewalls, or IT Act sections."
        )
        return jsonify({ 'response': safe })

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    """Serve the React app for all routes"""
    # Check if it's a static file request (assets, etc.)
    if path and not path.startswith('api'):
        # Check if the file exists in static folder
        file_path = os.path.join(app.static_folder, path)
        if os.path.exists(file_path) and os.path.isfile(file_path):
            return app.send_static_file(path)
    # For all other routes, serve index.html (React Router will handle routing)
    return app.send_static_file('index.html')


if __name__ == '__main__':
    # Defaults to 0.0.0.0:5050 to match vite proxy; adjust via env if needed.
    host = os.environ.get('FLASK_HOST', '0.0.0.0')
    port = int(os.environ.get('FLASK_PORT', '5050'))
    debug = (os.environ.get('FLASK_DEBUG', 'true').lower() in {'1','true','yes','on'})
    app.run(host=host, port=port, debug=debug)


