"""Smoke-test the static app and regenerate actual screenshots."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
import csv
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

server = ThreadingHTTPServer(('127.0.0.1',0), partial(SimpleHTTPRequestHandler, directory='.'))
Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('chromium'))
    page=browser.new_page(viewport={'width':1440,'height':950})
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
    page.goto('http://127.0.0.1:'+str(server.server_port))
    def check(selector,text):
        page.locator(selector).filter(has_text=text).first.wait_for(timeout=3000)
    def capture(name):
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.screenshot(path='screenshots/'+name+'.png',full_page=True)
    check('#metrics','1,293.1')
    assert page.request.get(page.url+page.locator('.hero a').get_attribute('href')).ok
    capture('portfolio')
    page.click('text=Table')
    check('#plot','939.3')
    page.click('text=Chart')
    page.click('text=Stretch')
    page.check('#terms')
    check('#summary','27.6m')
    capture('stretch')
    with page.expect_download() as download:
        page.click('#export')
    rows=list(csv.reader(Path(download.value.path()).read_text().splitlines()))
    assert abs(float(rows[9][5])-1586.799686)<1e-5
    assert abs(float(rows[1][5])-27.608562)<1e-5
    page.fill('#base','500')
    page.press('#base','Enter')
    check('#metrics','1,000.0')
    page.click('#reset')
    page.click('a[href="#ventures/2"]')
    check('#detail','47.83')
    capture('venture')
    page.press('#scale','Home')
    check('#metrics','Excluded')
    page.click('nav a[href="#portfolio"]')
    check('#metrics','306.0')
    page.click('#reset')
    page.click('nav a[href="#execution"]')
    page.check('#gate20')
    page.check('#gate21')
    check('#progress2','Ready')
    capture('execution')
    for width in [320,390,768,1024]:
        page.set_viewport_size({'width':width,'height':844})
        for route in ['sources','ventures','execution','portfolio']:
            page.click('nav a[href="#'+route+'"]')
            page.wait_for_selector('nav a.active[href="#'+route+'"]')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,route)
            if width==390 and route=='portfolio':
                capture('mobile')
    assert not errors,errors
    page.goto("http://127.0.0.1:"+str(server.server_port)+"/Growth-Lab.html")
    check("#metrics","1,293.1")
    page.click("text=Downside")
    check("#metrics","1,023.7")
    assert not errors,errors
    browser.close()
server.shutdown()
print('UI, CSV, state, screenshots and viewport checks passed')
