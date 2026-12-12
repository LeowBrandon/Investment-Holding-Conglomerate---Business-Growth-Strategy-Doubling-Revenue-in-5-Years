"""Build Proposal.pdf from Proposal.md using zero-dependency Markdown conversion and Playwright/Chrome."""
from base64 import b64encode
from pathlib import Path
import html
import re
import shutil
from playwright.sync_api import sync_playwright


def md_inline(text: str) -> str:
    text = html.escape(text)
    text = re.sub(r'!\[([^\]]*)\]\(([^)]+)\)', r'<img alt="\1" src="\2">', text)
    text = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', text)
    text = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', text)
    text = re.sub(r'\*([^*]+)\*', r'<em>\1</em>', text)
    text = re.sub(r'`([^`]+)`', r'<code>\1</code>', text)
    return text


def md_to_html(md_text: str) -> str:
    lines = md_text.splitlines()
    out = []
    i = 0
    n = len(lines)
    while i < n:
        line = lines[i]
        stripped = line.strip()
        if not stripped:
            i += 1
            continue
        if stripped.startswith("# "):
            out.append(f"<h1>{md_inline(stripped[2:])}</h1>")
            i += 1
        elif stripped.startswith("## "):
            out.append(f"<h2>{md_inline(stripped[3:])}</h2>")
            i += 1
        elif stripped.startswith("### "):
            out.append(f"<h3>{md_inline(stripped[4:])}</h3>")
            i += 1
        elif stripped.startswith("> "):
            quote_lines = []
            while i < n and lines[i].strip().startswith("> "):
                quote_lines.append(md_inline(lines[i].strip()[2:]))
                i += 1
            out.append("<blockquote><p>" + " ".join(quote_lines) + "</p></blockquote>")
        elif stripped.startswith("|") and i + 1 < n and lines[i + 1].strip().startswith("|") and "---" in lines[i + 1]:
            headers = [c.strip() for c in stripped.strip("|").split("|")]
            aligns = [c.strip() for c in lines[i + 1].strip().strip("|").split("|")]
            i += 2
            rows = []
            while i < n and lines[i].strip().startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            thead = "".join(
                f'<th style="text-align:{"right" if a.endswith(":") else "left"}">{md_inline(h)}</th>'
                for h, a in zip(headers, aligns)
            )
            tbody = ""
            for row in rows:
                tds = "".join(
                    f'<td style="text-align:{"right" if a.endswith(":") else "left"}">{md_inline(c)}</td>'
                    for c, a in zip(row, aligns)
                )
                tbody += f"<tr>{tds}</tr>"
            out.append(f"<table><thead><tr>{thead}</tr></thead><tbody>{tbody}</tbody></table>")
        elif re.match(r'^[-*]\s+', stripped):
            items = []
            while i < n and re.match(r'^[-*]\s+', lines[i].strip()):
                items.append("<li>" + md_inline(re.sub(r'^[-*]\s+', '', lines[i].strip())) + "</li>")
                i += 1
            out.append("<ul>" + "".join(items) + "</ul>")
        elif re.match(r'^\d+\.\s+', stripped):
            items = []
            while i < n and re.match(r'^\d+\.\s+', lines[i].strip()):
                items.append("<li>" + md_inline(re.sub(r'^\d+\.\s+', '', lines[i].strip())) + "</li>")
                i += 1
            out.append("<ol>" + "".join(items) + "</ol>")
        else:
            para = []
            while i < n and lines[i].strip() and not lines[i].strip().startswith(("#", ">", "|", "- ", "* ")) and not re.match(r'^\d+\.\s+', lines[i].strip()):
                para.append(md_inline(lines[i].strip()))
                i += 1
            out.append("<p>" + " ".join(para) + "</p>")
    return "\n".join(out)


body = md_to_html(Path("Proposal.md").read_text(encoding="utf-8"))
art_b64 = b64encode(Path("assets/kl.webp").read_bytes()).decode("ascii")
body = body.replace("assets/kl.webp", "data:image/webp;base64," + art_b64)

css = """
@page{size:A4;margin:17mm 16mm 17mm}
body{margin:0;font:10pt/1.46 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:#1e3530;font-variant-numeric:tabular-nums}
h1{font:normal 22pt/1.15 Georgia,serif;color:#0c3934;letter-spacing:-.5pt;break-before:page;border-top:3px solid #0c3934;padding-top:11pt;margin:0 0 13pt}
h1:first-child{break-before:auto}
h2{font-size:13pt;line-height:1.2;margin:13pt 0 7pt;color:#10604d}
p,li{margin:5.5pt 0}ul,ol{padding-left:16pt}img{width:100%;height:40mm;object-fit:cover;object-position:center;border-radius:8pt;margin:6pt 0}
table{border-collapse:collapse;width:100%;font-size:8.7pt;line-height:1.32;margin:10pt 0}
th,td{padding:4.5pt 6pt;vertical-align:top}
th{color:white;background:#0c3934;font-weight:600}td{border-bottom:1px solid #dce4df}
tr:nth-child(even){background:#f4f8f5}
blockquote{margin:8pt 0;padding:5pt 11pt;background:#fff4dd;border-left:3pt solid #d59d4b;border-radius:4pt}
strong,a{color:#0e5344}code{background:#eef4f1;padding:1pt 3pt;border-radius:3pt;font-size:8.5pt}
"""

chrome = shutil.which("chromium") or shutil.which("google-chrome") or shutil.which("chromium-browser")
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=chrome)
    page = browser.new_page()
    page.set_content(f'<!doctype html><meta charset="utf-8"><title>MUI Group | MUI 2.0 Investment Memo</title><style>{css}</style>{body}')
    footer = '<div style="width:100%;margin:0 16mm;color:#577469;font:8.5px Arial;display:flex;justify-content:space-between"><span>MUI GROWTH OS &nbsp;/&nbsp; INVESTMENT MEMORANDUM &amp; FORENSIC AUDIT &nbsp;•&nbsp; DEC 2026</span><span class="pageNumber"></span></div>'
    page.pdf(path="Proposal.pdf", format="A4", print_background=True, display_header_footer=True, header_template="<span></span>", footer_template=footer)
    browser.close()
print("Generated Proposal.pdf cleanly.")
