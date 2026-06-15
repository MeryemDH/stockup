/* ************************************************************************** */
/*                          Analytics Report PDF Generator                    */
/* ************************************************************************** */

import * as fs from 'fs';
import * as path from 'path';
import { marked } from 'marked';
import puppeteer from 'puppeteer';

/* -------------------------------------------------------------------------- */
/*                               Logo helper                                  */
/* -------------------------------------------------------------------------- */

/**
 * Reads logoprincipal2.png from the frontend assets and returns it as a
 * base64 data-URL so Puppeteer header/footer templates can embed it inline.
 * Falls back to an empty string when the file is not found (CI / Docker).
 */
function getLogoDataUrl(): string {
  const logoPath = path.resolve(
    process.cwd(),
    '..',
    'stockup-frontend',
    'src',
    'assets',
    'images',
    'logoprincipal2.png',
  );
  try {
    const data = fs.readFileSync(logoPath).toString('base64');
    return `data:image/png;base64,${data}`;
  } catch {
    return '';
  }
}

/* -------------------------------------------------------------------------- */
/*               Puppeteer header template  (repeats on every page)           */
/* -------------------------------------------------------------------------- */

/**
 * Puppeteer header templates are isolated from the page CSS — all styles
 * must be inline.  The amber bars are full-width; the inner padding (57 px)
 * matches the 15 mm left/right body margin so content aligns perfectly.
 */
function buildHeaderTemplate(
  logoDataUrl: string,
  monthName: string,
  year: number,
): string {
  const logoHtml = logoDataUrl
    ? `<img src="${logoDataUrl}" style="height:34px;display:block;" />`
    : `<span style="font-size:20px;font-weight:900;color:#0f172a;font-family:'Segoe UI',Arial,sans-serif;">
         Stock<span style="color:#f59e0b;">Up</span>
       </span>`;

  return `
<div style="
  width:100%;
  font-family:'Segoe UI',Arial,sans-serif;
  font-size:10px;
  -webkit-print-color-adjust:exact;
  print-color-adjust:exact;
">
  <!-- amber accent bar – top -->
  <div style="height:4px;background:#f59e0b;width:100%;"></div>

  <!-- main header row -->
  <div style="
    background:#ffffff;
    padding:10px 57px;
    display:flex;
    justify-content:space-between;
    align-items:center;
    border-bottom:1px solid #e2e8f0;
  ">
    ${logoHtml}
    <div style="font-size:10px;color:#64748b;text-align:right;line-height:1.6;">
      Rapport Analytics mensuel<br/>
      <span style="color:#f59e0b;font-weight:700;">${monthName} ${year}</span>
    </div>
  </div>

  <!-- amber accent bar – bottom -->
  <div style="height:3px;background:#f59e0b;width:100%;"></div>
</div>`;
}

/* -------------------------------------------------------------------------- */
/*               Puppeteer footer template  (repeats on every page)           */
/* -------------------------------------------------------------------------- */

/**
 * .pageNumber and .totalPages are Puppeteer magic classes — Chromium replaces
 * them with the actual page index / total at print time.
 */
function buildFooterTemplate(monthName: string, year: number): string {
  return `
<div style="
  width:100%;
  padding:9px 57px;
  display:flex;
  justify-content:space-between;
  align-items:center;
  font-family:'Segoe UI',Arial,sans-serif;
  font-size:9px;
  color:#94a3b8;
  -webkit-print-color-adjust:exact;
  print-color-adjust:exact;
  background:#f8f9ff;
  border-top:1px solid #e8ecfa;
  box-sizing:border-box;
">
  <span>StockUp — Rapport généré automatiquement par l'agent IA</span>
  <span>
    ${monthName} ${year}
    &nbsp;|&nbsp;
    Page <span class="pageNumber"></span> / <span class="totalPages"></span>
  </span>
</div>`;
}

/* -------------------------------------------------------------------------- */
/*                          HTML page body                                     */
/* -------------------------------------------------------------------------- */

/**
 * The body contains ONLY the content — no header / footer divs.
 * Puppeteer's displayHeaderFooter handles those above.
 *
 * Key CSS rules:
 *  • @page { size: A4 }  — enforces A4 at the CSS level too
 *  • page-break-inside: avoid  — keeps tables / blockquotes / code blocks intact
 *  • page-break-after: avoid   — keeps headings attached to the paragraph below
 *  • -webkit-print-color-adjust: exact  — preserves background colours on print
 */
function buildHtml(htmlContent: string): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <title>Rapport Analytics</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    @page { size: A4; }

    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      font-size: 13px;
      color: #52525b;
      background: #ffffff;
      line-height: 1.65;
    }

    /* ── Headings ── */
    h1 {
      font-size: 20px;
      font-weight: 800;
      color: #0f172a;
      margin: 28px 0 12px;
      padding-bottom: 8px;
      border-bottom: 2px solid #f59e0b;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      page-break-after: avoid;
    }
    h2 {
      font-size: 15px;
      font-weight: 700;
      color: #0f172a;
      margin: 22px 0 10px;
      padding-left: 10px;
      border-left: 3px solid #f59e0b;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      page-break-after: avoid;
    }
    h3 {
      font-size: 12px;
      font-weight: 700;
      color: #64748b;
      margin: 16px 0 8px;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      page-break-after: avoid;
    }

    /* ── Paragraphs & lists ── */
    p { margin-bottom: 8px; color: #52525b; }
    ul, ol { margin: 8px 0 12px 20px; }
    li { margin-bottom: 4px; color: #52525b; }
    strong { color: #18181b; }

    /* ── Tables ── */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 14px 0 20px;
      font-size: 12px;
      page-break-inside: avoid;
    }
    th {
      background: #0f172a;
      color: #f1f5f9;
      font-weight: 700;
      padding: 9px 12px;
      text-align: left;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    th:first-child { border-left: 3px solid #f59e0b; }
    td {
      padding: 8px 12px;
      border-bottom: 1px solid #e2e8f0;
      color: #334155;
    }
    tr:nth-child(even) td {
      background: #f8fafc;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    /* ── Code blocks ── */
    pre, code {
      background: #f1f5f9;
      border-radius: 6px;
      font-family: 'Courier New', monospace;
      font-size: 11.5px;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    pre { padding: 12px 16px; margin: 12px 0; page-break-inside: avoid; }
    code { padding: 2px 6px; }

    /* ── Blockquotes (strategy / insight boxes) ── */
    blockquote {
      border-left: 4px solid #f59e0b;
      padding: 12px 16px;
      margin: 14px 0;
      background: #fffbea;
      color: #52525b;
      page-break-inside: avoid;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    /* ── Horizontal rule ── */
    hr {
      border: none;
      border-top: 1px solid #e2e8f0;
      margin: 24px 0;
    }
  </style>
</head>
<body>
  ${htmlContent}
</body>
</html>`;
}

/* -------------------------------------------------------------------------- */
/*                            PDF Generator                                   */
/* -------------------------------------------------------------------------- */

export async function generatePdf(
  markdown: string,
  month: number,
  year: number,
): Promise<Buffer> {
  const monthName = new Date(year, month - 1, 1).toLocaleString('fr-FR', {
    month: 'long',
  });

  const logoDataUrl = getLogoDataUrl();
  const htmlContent = await marked(markdown);
  const fullHtml = buildHtml(htmlContent);

  const executablePath =
    process.env.PUPPETEER_EXECUTABLE_PATH ??
    'C:\\Users\\marya\\.cache\\puppeteer\\chrome-headless-shell\\win64-149.0.7827.22\\chrome-headless-shell-win64\\chrome-headless-shell.exe';

  const browser = await puppeteer.launch({
    headless: true,
    executablePath,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
    ],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(fullHtml, { waitUntil: 'load' });

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: buildHeaderTemplate(logoDataUrl, monthName, year),
      footerTemplate: buildFooterTemplate(monthName, year),
      margin: {
        // top must be ≥ header height (4px bar + ~54px logo row + 3px bar ≈ 61 px ≈ 16 mm)
        // The extra ~8 mm gives breathing room between the header and the first line of text.
        top: '25mm',
        // bottom must be ≥ footer height (~35 px ≈ 9 mm) + breathing room
        bottom: '16mm',
        left: '15mm',   // 57 px — matches header/footer inner padding
        right: '15mm',
      },
    });

    return Buffer.from(pdf);
  } finally {
    await browser.close();
  }
}
