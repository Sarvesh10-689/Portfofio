import http.server
import socketserver
import webbrowser
import socket

PORT = 8000

def get_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('10.255.255.255', 1))
        IP = s.getsockname()[0]
    except Exception:
        IP = '127.0.0.1'
    finally:
        s.close()
    return IP

class Handler(http.server.SimpleHTTPRequestHandler):
    pass

ip_addr = get_ip()
print("=" * 60)
print("       SARVESH DAPHALE PORTFOLIO - PORTABLE SERVER")
print("=" * 60)
print(f"Local PC URL:    http://localhost:{PORT}")
print(f"Network LAN URL: http://{ip_addr}:{PORT}")
print("=" * 60)
print("Opening portfolio in default browser...")
webbrowser.open(f"http://localhost:{PORT}")

with socketserver.TCPServer(("0.0.0.0", PORT), Handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
