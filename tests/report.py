"""Build the investment memo from Markdown using Pandoc and Playwright."""
from base64 import b64encode
from pathlib import Path
import shutil
import subprocess
from playwright.sync_api import sync_playwright

body = subprocess.check_output(["pandoc", "-f", "gfm", "-t", "html5", "Proposal.md"], text=True)
body = body.replace('assets/kl.webp', 'data:image/webp;base64,' + b64encode(Path('assets/kl.webp').read_bytes()).decode())
css = """
@page{size:A4;margin:19mm 17mm 18mm}
body{margin:0;font:10.6pt/1.45 Arial,sans-serif;color:#273d38}
h1{font:normal 24pt/1.16 Georgia,serif;color:#0e4b40;letter-spacing:-.6pt;break-before:page;border-top:3px solid #0e4b40;padding-top:13pt;margin:0 0 16pt}
h1:first-child{break-before:auto}
h2{font-size:14pt;line-height:1.15;margin:15pt 0 8pt;color:#136c59}
p,li{margin:7pt 0}ul{padding-left:16pt}img{width:100%;height:43mm;object-fit:cover;object-position:center;border-radius:8pt}
table{border-collapse:collapse;width:100%;font-size:9.4pt;line-height:1.32;margin:12pt 0}
th,td{padding:5pt 7pt;text-align:left;vertical-align:top}
th{color:white;background:#144d42}td{border-bottom:1px solid #dde5e0}
tr:nth-child(even){background:#f1f6f3}
blockquote{margin:9pt 0;padding:3pt 12pt;background:#fff3da;border-left:3pt solid #d59d4b}
strong,a{color:#0f5749}a{text-underline-offset:2pt}
"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('chromium'))
    t=b.new_page()
    t.set_content('<!doctype html><meta charset="utf-8"><title>MUI Group | The price of doubling</title><style>'+css+'</style>'+body)
    footer='<div style="width:100%;margin:0 17mm;color:#577469;font:9px Arial;display:flex;justify-content:space-between"><span>MUI GROUP &nbsp; / &nbsp; INDEPENDENT INVESTMENT STUDY &nbsp; • &nbsp; DEC 2026</span><span class="pageNumber"></span></div>'
    t.pdf(path="Proposal.pdf",format="A4",print_background=True,display_header_footer=True,header_template="<span></span>",footer_template=footer)
    b.close()
