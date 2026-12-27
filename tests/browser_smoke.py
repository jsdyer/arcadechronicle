"""Visit a project-path build in Chromium with no network dependencies."""
import os
import shutil
import tempfile
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import Error, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def capture(page, path):
    """Retry only the transient compositor failure seen on headless Chromium."""
    for attempt in range(3):
        try:
            page.screenshot(path=str(path), full_page=attempt < 2, animations="disabled", timeout=25000)
            return
        except Error as error:
            if "Page.captureScreenshot" not in str(error) or "Unable to capture screenshot" not in str(error) or attempt == 2:
                raise
            page.wait_for_timeout(250 * (attempt + 1))


def main():
    checks = ROOT/'browser-checks'
    checks.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as root:
        shutil.copytree(ROOT/'dist', Path(root)/'arcadechronicle')
        handler = partial(Quiet, directory=root)
        with ThreadingHTTPServer(('127.0.0.1', 0), handler) as http:
            threading.Thread(target=http.serve_forever, daemon=True).start()
            with sync_playwright() as pw:
                browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
                url = f'http://127.0.0.1:{http.server_port}/arcadechronicle/'
                for w in (1280, 768, 390, 320):
                    p = browser.new_page(viewport={'width':w,'height':900})
                    p.set_default_timeout(3500)
                    p.route('**/assets/tool-metrics.js', lambda r:r.fulfill(body='',content_type='text/javascript'))
                    errors = []
                    p.on('pageerror',lambda e: errors.append(str(e)))
                    p.goto(url)
                    assert p.inner_text('#count').startswith('2 matches')
                    assert p.inner_text('#left h3') == 'Centipede'
                    assert p.inner_text('#right h3') == 'Millipede'
                    assert 'DDT' in p.inner_text('#right')
                    assert p.locator('#control').bounding_box()['y'] < 740
                    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
                    capture(p, checks/f'comparison-{w}.png')
                    p.select_option('#players','4')
                    assert p.locator('#empty').is_visible()
                    p.locator('#recovery button').first.click()
                    p.select_option('#screen','horizontal')
                    p.select_option('#players','2')
                    assert p.inner_text('#left h3') == 'Atari Football'
                    assert p.inner_text('#right h3') == 'Marble Madness'
                    p.click('#reset')
                    p.select_option('#a','nbajam')
                    p.select_option('#b','ssprint')
                    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
                    p.click('#bookmark')
                    p.reload()
                    assert p.inner_text('#left h3') == 'NBA Jam'
                    assert p.inner_text('#right h3') == 'Super Sprint'
                    p.locator('#list button[aria-label="Show Asteroids in slot B"]').click()
                    assert p.inner_text('#right h3') == 'Asteroids'
                    p.fill('#query','<img src=x onerror="bad()">')
                    assert p.locator('#empty').is_visible() and p.locator('img').count() == 0
                    p.fill('#query','DDT')
                    assert p.inner_text('#left h3') == 'Millipede'
                    assert 'DDT' not in p.get_attribute('#bookmark','href')
                    p.goto(url+'#a=unknown')
                    p.locator('#warning').wait_for()
                    p.emulate_media(media='print')
                    assert p.locator('#left').is_visible() and not p.locator('#clues').is_visible()
                    assert not errors,errors
                    p.close()
                    print('Browser verified at width',w)
                browser.close()
            http.shutdown()


if __name__ == '__main__':
    main()
