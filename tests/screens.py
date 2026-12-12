"""End-to-end UI, AI Swarm, 32-Case Benchmark, CSV, Responsive Viewport & Offline Bundle Verification + Screenshots."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
import csv
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory="."))
Thread(target=server.serve_forever, daemon=True).start()
base_url = f"http://127.0.0.1:{server.server_port}"
chrome = shutil.which("chromium") or shutil.which("google-chrome") or shutil.which("chromium-browser")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=chrome)
    page = browser.new_page(viewport={"width": 1440, "height": 960})
    errors = []
    page.on("pageerror", lambda err: errors.append(f"PAGEERROR: {err}"))
    page.on("response", lambda r: errors.append(f"HTTP {r.status}: {r.url}") if r.status >= 400 else None)

    def check(selector, text):
        page.locator(selector).filter(has_text=text).first.wait_for(timeout=4000)

    def capture(name):
        sw = page.evaluate("document.documentElement.scrollWidth")
        iw = page.evaluate("window.innerWidth")
        assert sw <= iw, f"Horizontal overflow on {name}: scrollWidth={sw} > innerWidth={iw}"
        page.screenshot(path=f"screenshots/{name}.png", full_page=True)

    # 1. Portfolio (MUI 2.0 Audited Strategy Base)
    page.goto(base_url)
    check("#metrics", "1,048.0")
    check("#metrics", "129.7")
    check("#mcNote", "P(NPV > 0)")
    assert page.request.get(f"{base_url}/Proposal.pdf").ok
    capture("portfolio")

    # 2. Portfolio AI Constrained Optimizer + CSV Export
    page.click("#quickOptimize")
    check("#metrics", "205.1")
    capture("optimized")
    with page.expect_download() as dl:
        page.click("#export")
    rows = list(csv.reader(Path(dl.value.path()).read_text().splitlines()))
    assert abs(float(rows[1][10]) - 205.13) < 0.2, f"Unexpected exported NPV: {rows[1][10]}"

    # Test Legacy Mode Parity Switch inside UI
    page.click('button[data-mode="legacy"]')
    check("#metrics", "1,293.1")
    page.click("text=Stretch")
    page.check("#terms")
    check("#summary", "27.6m")
    capture("stretch")

    # Switch back to MUI 2.0 Audited Strategy
    page.click('button[data-mode="upgraded"]')
    check("#metrics", "1,048.0")

    # 3. 5-Agent Investment Committee AI Swarm View
    page.click('nav a[href="#agent"]')
    check("#agentOutput", "VERIFIED")
    # Trigger Constrained Optimization Mission to showcase full 5-agent trace + Actionable Patch button
    page.click('button:has-text("Optimize for 2x Revenue & Max NPV")')
    check("#agentOutput", "Apply Optimization to Portfolio")
    check("#agentOutput", "optimize_capital_allocation")
    capture("ai_agent")

    # 4. Venture Deep-Dive View (IHM Apex with TAM/SAM/SOM & Competitors)
    page.click('nav a[href="#ventures"]')
    check("#metrics", "142.7")
    check("#detail", "60.90")
    capture("venture")

    # Test zero-scale exclusion
    page.press("#scale", "Home")
    check("#metrics", "Excluded")
    page.click("#reset")

    # 5. Forensic Proposal Audit View (61 -> 95/100)
    page.click('nav a[href="#audit"]')
    check("#main", "FLAW-01")
    check("#main", "FLAW-04")
    capture("audit")

    # 6. Execution & Red-Team Kill-Switches View (with Persistent Gates)
    page.click('nav a[href="#execution"]')
    page.check("#gate_upgraded_0_0")
    page.check("#gate_upgraded_0_1")
    check("#progress_0", "Ready for Investment Committee")
    capture("execution")

    # 7. Live 32-Case AI Quality & Benchmarks View
    page.click('nav a[href="#benchmarks"]')
    check("#main", "100%")
    check("#main", "32/32")
    page.click("#rerunBenchBtn")
    check("#main", "ECE")
    capture("benchmarks")

    # 8. Research & Bursa Evidence Register View
    page.click('nav a[href="#sources"]')
    check("#main", "E12")
    check("#main", "Tencent Cloud")

    # 9. Responsive Width Verification across 320, 390, 768, 1024px
    for width in [320, 390, 768, 1024]:
        page.set_viewport_size({"width": width, "height": 844})
        for r in ["portfolio", "agent", "ventures", "audit", "execution", "benchmarks", "sources"]:
            page.click(f'nav a[href="#{r}"]')
            page.wait_for_selector(f'nav a.active[href="#{r}"]')
            sw = page.evaluate("document.documentElement.scrollWidth")
            assert sw <= width, f"Overflow at width={width} on route={r}: scrollWidth={sw}"
            if width == 390 and r == "portfolio":
                capture("mobile")

    assert not errors, errors

    # 10. Standalone Offline Bundle Smoke-Test (Growth-Lab.html)
    page.set_viewport_size({"width": 1440, "height": 960})
    page.goto(f"{base_url}/Growth-Lab.html")
    check("#metrics", "1,048.0")
    page.click('nav a[href="#benchmarks"]')
    check("#main", "32/32")
    page.click('nav a[href="#agent"]')
    check("#agentOutput", "VERIFIED")
    assert not errors, errors

    browser.close()

server.shutdown()
print("ALL UI, AI SWARM, 32-CASE BENCHMARK, CSV, VIEWPORT, OFFLINE BUNDLE & SCREENSHOT CHECKS PASSED!")
