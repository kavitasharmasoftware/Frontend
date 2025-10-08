import http.server
import socketserver
import webbrowser
import threading
import time

# Define the port
PORT = 8000

# Create a simple HTTP request handler
Handler = http.server.SimpleHTTPRequestHandler

# Create the server
with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Server running at http://localhost:{PORT}/")
    print("Press Ctrl+C to stop the server")
    
    # Open the browser in a separate thread after a short delay
    def open_browser():
        time.sleep(1)
        webbrowser.open(f"http://localhost:{PORT}/demo.html")
    
    # Start the browser opening in a separate thread
    browser_thread = threading.Thread(target=open_browser)
    browser_thread.daemon = True
    browser_thread.start()
    
    try:
        # Start the server
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")