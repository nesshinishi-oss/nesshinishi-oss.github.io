import os
import base64
import urllib.parse
from http.server import BaseHTTPRequestHandler, HTTPServer

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'screenshots')


class H(BaseHTTPRequestHandler):
    def _cors(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', '*')

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_POST(self):
        try:
            name = urllib.parse.unquote(self.path.split('/save/', 1)[1])
            name = os.path.basename(name)
            length = int(self.headers.get('Content-Length', '0'))
            data = self.rfile.read(length)
            if data.startswith(b'data:'):
                data = base64.b64decode(data.split(b',', 1)[1])
            with open(os.path.join(OUT, name), 'wb') as f:
                f.write(data)
            self.send_response(200)
            self._cors()
            self.end_headers()
            self.wfile.write(b'ok ' + str(len(data)).encode())
        except Exception as e:  # noqa
            self.send_response(500)
            self._cors()
            self.end_headers()
            self.wfile.write(str(e).encode())

    def log_message(self, *a):
        pass


HTTPServer(('127.0.0.1', 8124), H).serve_forever()
