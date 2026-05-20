"""
Atomic Funnels — Ad Library Server
Tiny Flask app that serves the v4/ static gallery.
Local: PORT=8106 python server.py
Railway: gunicorn server:app (set PORT via Railway env)
"""
import os
from flask import Flask, send_from_directory, abort

ROOT = os.path.dirname(os.path.abspath(__file__))
V4 = os.path.join(ROOT, "v4")

app = Flask(__name__, static_folder=None)


@app.route("/")
def root():
    return send_from_directory(V4, "index.html")


@app.route("/health")
def health():
    return {"ok": True, "service": "atomic-funnels-ad-library"}


@app.route("/<path:path>")
def assets(path):
    # Block traversal
    if ".." in path or path.startswith("/"):
        abort(404)
    full = os.path.join(V4, path)
    if not os.path.isfile(full):
        abort(404)
    return send_from_directory(V4, path)


# Cache control: JPEGs + JS/CSS can cache, HTML always fresh
@app.after_request
def cache_control(resp):
    p = resp.headers.get("Content-Type", "")
    if "html" in p:
        resp.headers["Cache-Control"] = "no-cache"
    elif any(t in p for t in ("javascript", "css", "image")):
        resp.headers["Cache-Control"] = "public, max-age=3600"
    return resp


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8106))
    app.run(host="0.0.0.0", port=port, debug=False)
