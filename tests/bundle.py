"""Build a single-file offline edition (Growth-Lab.html) with inline scripts, stylesheet and illustration."""
from base64 import b64encode
from pathlib import Path

page = Path("index.html").read_text(encoding="utf-8")
style = Path("style.css").read_text(encoding="utf-8")
art = b64encode(Path("assets/kl.webp").read_bytes()).decode("ascii")
style = style.replace("assets/kl.webp", "data:image/webp;base64," + art)
page = page.replace('<link rel="stylesheet" href="style.css">', "<style>\n" + style + "\n</style>")

base = "https://github.com/LeowBrandon/Investment-Holding-Conglomerate---Business-Growth-Strategy-Doubling-Revenue-in-5-Years/blob/main/"
scripts = ("knowledge.js", "model.js", "agents.js", "benchmarks/eval_suite.js", "app.js")
for name in scripts:
    tag = f'<script defer src="{name}"></script>'
    page = page.replace(tag, "")
    source = Path(name).read_text(encoding="utf-8")
    for path in ("Proposal.pdf", "research/evidence.md"):
        source = source.replace(f'href="{path}"', f'href="{base}{path}"')
    # Prevent closing script tag inside embedded JS strings
    source = source.replace("</script>", "<\\/script>")
    page = page.replace("</body>", f"<script>\n{source}\n</script>\n</body>")

Path("Growth-Lab.html").write_text(page, encoding="utf-8")
print(f"Bundled Growth-Lab.html ({len(page):,} bytes) with {len(scripts)} inline modules.")
