#!/usr/bin/env python3
"""
Generate the downloadable internship certificates and their QR codes.

Single source of truth: src/content/certificates.json
Base design:            scripts/certificate.base.html  (the approved template)

Outputs (committed static assets):
  public/certificates/<serial>.html   – print-ready certificate, self-contained
  public/verify/qr/<serial>.svg       – scannable QR used on the /verify page

Run from the project root (studio-main):
  python scripts/build_certificates.py
"""

import json
import re
import html
from pathlib import Path

import qrcode

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src" / "content" / "certificates.json"
BASE = ROOT / "scripts" / "certificate.base.html"
OUT_CERT = ROOT / "public" / "certificates"
OUT_QR = ROOT / "public" / "verify" / "qr"

BASE_URL = "https://inventacore.org"
MODULE_COLOR = "#12162B"  # matches the certificate ink; ~18:1 contrast on white

# --- placeholders present in the base template (the approved sample values) ---
SAMPLE_NAME = '<div class="name">Manaal Pervaiz</div>'
SAMPLE_TRACK = "Agentic AI &amp; LLM Engineering"
SAMPLE_SERIAL = "INV-INT-2026-0147"
SAMPLE_QR = '<div class="qr"></div>'
BODY_COPY_RE = re.compile(r'<div class="body-copy">.*?</div>', re.DOTALL)

PRINT_BAR = """
<style>
  .cert-actions{position:fixed;top:16px;right:16px;z-index:50;font-family:'Mona Sans',system-ui,sans-serif;}
  .cert-actions button{cursor:pointer;border:1px solid #2E2A6B;background:#2E2A6B;color:#fff;font-size:13px;font-weight:600;padding:9px 16px;border-radius:8px;letter-spacing:.02em;box-shadow:0 6px 18px rgba(0,0,0,.25);}
  .cert-actions button:hover{background:#3a367f;}
  @media print{.no-print{display:none!important;}}
</style>
<div class="cert-actions no-print">
  <button type="button" onclick="window.print()">Download / Print (PDF)</button>
</div>
"""


def qr_matrix(url: str):
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_M,
        box_size=1,
        border=4,
    )
    qr.add_data(url)
    qr.make(fit=True)
    return qr.get_matrix()


def qr_svg(url: str, px: int, inline: bool) -> str:
    """Return an SVG string. Black modules are merged into per-row rects."""
    m = qr_matrix(url)
    n = len(m)
    rects = []
    for y, row in enumerate(m):
        x = 0
        while x < n:
            if row[x]:
                run = 1
                while x + run < n and row[x + run]:
                    run += 1
                rects.append(
                    f'<rect x="{x}" y="{y}" width="{run}" height="1" fill="{MODULE_COLOR}"/>'
                )
                x += run
            else:
                x += 1
    xmlns = ' xmlns="http://www.w3.org/2000/svg"'
    body = (
        f'<svg{xmlns} viewBox="0 0 {n} {n}" width="{px}" height="{px}" '
        f'shape-rendering="crispEdges" role="img" '
        f'aria-label="QR code to verify certificate at {html.escape(url)}">'
        f'<rect width="{n}" height="{n}" fill="#ffffff"/>'
        + "".join(rects)
        + "</svg>"
    )
    return body


def _join_titles(titles: list[str]) -> str:
    """'<b>A</b>' | '<b>A</b> and <b>B</b>' | '<b>A</b>, <b>B</b> and <b>C</b>'."""
    bolded = [f"<b>{t}</b>" for t in titles]
    if len(bolded) == 1:
        return bolded[0]
    return ", ".join(bolded[:-1]) + " and " + bolded[-1]


def build_certificate(base_html: str, cert: dict) -> str:
    name = html.escape(cert["name"])
    track = html.escape(cert["certTrack"])
    serial = cert["serial"]

    titles = [html.escape(p["title"]) for p in cert["projects"]]
    projects_str = _join_titles(titles)
    # Comma before the trailing "and demonstrating..." only when >1 project,
    # to avoid an awkward double "and".
    connector = ", and" if len(titles) > 1 else " and"

    body_copy = (
        '<div class="body-copy">\n'
        "      has successfully completed the "
        "<b>InventaCore AI Virtual Internship Program</b>, building "
        f"{projects_str}{connector} demonstrating strong applied skills in "
        f"<b>{track}</b> — completing all assigned project briefs with "
        "consistency, initiative, and technical rigor over the course of the "
        "program.\n    </div>"
    )

    verify_url = f"{BASE_URL}/verify/{serial}"
    qr_inline = qr_svg(verify_url, px=60, inline=True)
    qr_div = (
        '<div class="qr" style="background:#fff;background-image:none;'
        'display:flex;align-items:center;justify-content:center;overflow:hidden;">'
        f"{qr_inline}</div>"
    )

    out = base_html
    out = out.replace(SAMPLE_NAME, f'<div class="name">{name}</div>')
    out = BODY_COPY_RE.sub(lambda _: body_copy, out, count=1)
    out = out.replace(SAMPLE_TRACK, track)
    out = out.replace(SAMPLE_SERIAL, serial)
    out = out.replace(SAMPLE_QR, qr_div)
    out = out.replace("</body>", PRINT_BAR + "\n</body>")
    return out


def main():
    certs = json.loads(DATA.read_text(encoding="utf-8"))
    base_html = BASE.read_text(encoding="utf-8")

    # sanity: the placeholders we depend on must exist exactly once
    for token in (SAMPLE_NAME, SAMPLE_TRACK, SAMPLE_SERIAL, SAMPLE_QR):
        if base_html.count(token) != 1:
            raise SystemExit(
                f"Template placeholder not found exactly once: {token!r} "
                f"(found {base_html.count(token)})"
            )

    OUT_CERT.mkdir(parents=True, exist_ok=True)
    OUT_QR.mkdir(parents=True, exist_ok=True)

    for cert in certs:
        serial = cert["serial"]
        verify_url = f"{BASE_URL}/verify/{serial}"

        cert_html = build_certificate(base_html, cert)
        (OUT_CERT / f"{serial}.html").write_text(cert_html, encoding="utf-8")

        (OUT_QR / f"{serial}.svg").write_text(
            qr_svg(verify_url, px=240, inline=False), encoding="utf-8"
        )
        titles = " + ".join(p["title"] for p in cert["projects"])
        print(f"  {serial}  {cert['name']:<24}  {titles}")

    print(f"\nGenerated {len(certs)} certificates -> {OUT_CERT}")
    print(f"Generated {len(certs)} QR codes     -> {OUT_QR}")


if __name__ == "__main__":
    main()
