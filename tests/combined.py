"""Open the two modes at their production path with no off-site traffic."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass
    def translate_path(self, path):
        return super().translate_path(path.removeprefix("/arcadechronicle"))

with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(root / "dist"))) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for width in (360, 1180):
            errors = []
            p = b.new_page(viewport={"width":width, "height":920})
            p.on("pageerror", lambda error: errors.append(str(error)))
            p.route("**/assets/**", lambda r: r.fulfill(status=204))
            p.set_default_timeout(6000)
            base = f"http://127.0.0.1:{server.server_port}/arcadechronicle/"
            p.goto(base)
            p.click("#left .nearby a")
            expect(p.locator("#search")).to_have_value("1980")
            assert p.locator("#cards .stamp").count() > 0
            assert set(p.locator("#cards .stamp").all_inner_texts()) == {"1980"}
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
            p.locator("#cards .cabinet-link").first.click()
            expect(p.locator("#left .edition")).to_contain_text("1980")
            p.goto(base+"#a=gauntlet")
            expect(p.locator("#left .nearby a")).to_contain_text("1980s")
            p.click("#left .nearby a")
            expect(p.locator("#era")).to_have_value("1980")
            assert not errors, errors
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
            p.close()
        b.close()
    server.shutdown()
