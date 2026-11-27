"""Run Athar Green locally on this computer only."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
import webbrowser

ROOT = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = 7070
URL = f"http://{HOST}:{PORT}/index.html"


def open_default_browser() -> None:
    """Open the URL with the Windows default browser; do not force a browser."""
    try:
        opened = webbrowser.open(URL, new=2, autoraise=True)
    except Exception as exc:  # pragma: no cover - depends on desktop environment
        print(f"Could not open the browser automatically: {exc}")
        opened = False
    if not opened:
        print("Open this address manually in your default browser:")
        print(URL)


class NoCacheHandler(SimpleHTTPRequestHandler):
    """Always serve fresh files so updated pages never show an old cached version."""

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()


def main() -> None:
    handler = partial(NoCacheHandler, directory=str(ROOT))
    try:
        server = ThreadingHTTPServer((HOST, PORT), handler)
    except OSError as error:
        raise SystemExit(
            f"Could not start Athar Green on port {PORT}. "
            "Close another program using this port, then try again. "
            f"Details: {error}"
        )

    print("Athar Green is running locally on this computer only.")
    print(f"Opening the home page in your default browser: {URL}")
    print("Keep this window open while using the site. Press Ctrl+C to stop.")
    threading.Timer(1.0, open_default_browser).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nAthar Green has stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
