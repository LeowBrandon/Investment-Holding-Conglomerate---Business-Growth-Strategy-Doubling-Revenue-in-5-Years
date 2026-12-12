"""Build a single-file edition with inline scripts, stylesheet and illustration."""
from base64 import b64encode
from pathlib import Path

page = Path("index.html").read_text()
style = Path("style.css").read_text()
art = b64encode(Path("assets/kl.webp").read_bytes()).decode()
style = style.replace("assets/kl.webp", "data:image/webp;base64," + art)
page = page.replace('<link rel="stylesheet" href="style.css">', "<style>" + style + "</style>")
base = "https://github.com/LeowBrandon/Investment-Holding-Conglomerate---Business-Growth-Strategy-Doubling-Revenue-in-5-Years/blob/main/"
for name in ("model.js", "app.js"):
    tag = f'<script defer src="{name}"></script>'
    page = page.replace(tag, "")
    source = Path(name).read_text()
    for path in ("Proposal.pdf", "research/evidence.md"):
        source = source.replace(f'href="{path}"', f'href="{base}{path}"')
    page = page.replace("</body>", "<script>\n" + source + "\n</script>\n</body>")
Path("Growth-Lab.html").write_text(page)
