import http.server,json,sys
class H(http.server.BaseHTTPRequestHandler):
    def do_PUT(s):
        n=int(s.headers.get('content-length',0));b=json.loads(s.rfile.read(n));open('/tmp/ghm.log','a').write(s.path+' | '+b['message']+' | '+b['branch']+'\n');s.send_response(201);s.end_headers();s.wfile.write(b'{}')
    def do_GET(s):s.send_response(404);s.end_headers()
    def log_message(s,*a):pass
http.server.HTTPServer(('127.0.0.1',8899),H).serve_forever()
