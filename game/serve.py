#!/usr/bin/env python3
"""Launcher for *The Letter i* — serves this folder on a free port and prints the address.

    python3 serve.py                 # free port, opens the default browser
    python3 serve.py --port 8777     # fixed port
    python3 serve.py --no-browser    # only print the address
"""
import argparse
import http.server
import os
import socketserver
import webbrowser

HERE = os.path.dirname(os.path.abspath(__file__))


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=HERE, **kwargs)

    def log_message(self, fmt, *args):
        pass                                    # keep the console readable


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--port", type=int, default=0, help="port to serve on (0 = pick a free one)")
    ap.add_argument("--host", default="127.0.0.1", help="bind address (default 127.0.0.1)")
    ap.add_argument("--no-browser", action="store_true", help="print the address but do not open it")
    args = ap.parse_args()

    with Server((args.host, args.port), Handler) as httpd:
        port = httpd.server_address[1]
        url = f"http://localhost:{port}/index.html"
        print("\n  Word World Puzzle · The Letter i\n", flush=True)
        print(f"  Open:  {url}", flush=True)
        print(f"  Folder: {HERE}\n  Stop:  Ctrl-C\n", flush=True)
        if not args.no_browser:
            webbrowser.open(url)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n  Stopped.")


if __name__ == "__main__":
    main()
