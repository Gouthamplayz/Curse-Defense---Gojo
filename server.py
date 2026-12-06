# Simple static server. Run: python server.py  ->  http://localhost:8000
import http.server, socketserver, os
PORT = int(os.environ.get("PORT", 8000))
os.chdir(os.path.dirname(os.path.abspath(__file__)))
with socketserver.TCPServer(("", PORT), http.server.SimpleHTTPRequestHandler) as httpd:
    print(f"Running at http://localhost:{PORT}")
    httpd.serve_forever()
