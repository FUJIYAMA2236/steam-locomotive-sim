import http.server,os,sys
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'shots');os.makedirs(OUT,exist_ok=True)
ROOT=sys.argv[1]
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=ROOT,**k)
    def end_headers(s): s.send_header('Cache-Control','no-store'); super().end_headers()
    def do_GET(s):
        if s.path.startswith('/__h.js'):
            d=open(os.path.join(os.path.dirname(OUT),'h.js'),'rb').read(); s.send_response(200); s.send_header('Content-Type','text/javascript'); s.end_headers(); s.wfile.write(d); return
        if s.path.startswith('/__f/'):
            d=open(os.path.join(os.path.dirname(OUT),os.path.basename(s.path.split('?')[0])),'rb').read(); s.send_response(200); s.send_header('Content-Type','text/javascript'); s.end_headers(); s.wfile.write(d); return
        super().do_GET()
    def do_POST(s):
        n=os.path.basename(s.path); n=''.join(c for c in n if c.isalnum() or c in '._-')
        d=s.rfile.read(int(s.headers['Content-Length'])); open(os.path.join(OUT,n),'wb').write(d)
        s.send_response(200); s.end_headers(); s.wfile.write(b'ok')
    def log_message(s,*a): pass
http.server.ThreadingHTTPServer(('127.0.0.1',8766),H).serve_forever()
