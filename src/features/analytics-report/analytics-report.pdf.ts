/* ************************************************************************** */
/*                          Analytics Report PDF Generator                    */
/* ************************************************************************** */

import { marked } from 'marked';
import puppeteer from 'puppeteer';

/* -------------------------------------------------------------------------- */
/*                              HTML Template                                 */
/* -------------------------------------------------------------------------- */

function buildHtml(htmlContent: string, month: number, year: number): string {
  const monthName = new Date(year, month - 1, 1).toLocaleString('fr-FR', {
    month: 'long',
  });

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rapport Analytics — ${monthName} ${year}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      font-size: 13px;
      color: #52525b;
      background: #f4f4f5;
      line-height: 1.65;
    }

    /* ── Header banner ── */
    .report-header {
      background-color: #0f172a;
      padding: 0;
      margin-bottom: 32px;
    }
    .report-header .amber-bar-top {
      height: 4px;
      background: #f59e0b;
    }
    .report-header .header-inner {
      padding: 28px 44px 32px 44px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .report-header .brand {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 32px;
      font-weight: 400;
      color: #f1f5f9;
      letter-spacing: -0.5px;
    }
    .report-header .brand em {
      font-style: italic;
      color: #f59e0b;
    }
    .report-header .meta {
      font-size: 11px;
      color: #94a3b8;
      text-align: right;
      line-height: 1.6;
    }
    .report-header .amber-bar-bottom {
      height: 3px;
      background: #f59e0b;
    }

    /* ── Content wrapper ── */
    .content {
      background: #ffffff;
      padding: 40px 44px;
      border: 1px solid rgba(15,23,42,0.09);
    }

    /* ── Titles ── */
    h1 {
      font-size: 20px;
      font-weight: 800;
      color: #0f172a;
      margin: 32px 0 12px;
      padding-bottom: 8px;
      border-bottom: 2px solid #f59e0b;
    }
    h2 {
      font-size: 15px;
      font-weight: 700;
      color: #0f172a;
      margin: 22px 0 10px;
      padding-left: 10px;
      border-left: 3px solid #f59e0b;
    }
    h3 {
      font-size: 12px;
      font-weight: 700;
      color: #64748b;
      margin: 16px 0 8px;
      text-transform: uppercase;
      letter-spacing: 0.6px;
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
    }
    th {
      background: #0f172a;
      color: #f1f5f9;
      font-weight: 700;
      padding: 9px 12px;
      text-align: left;
    }
    th:first-child { border-left: 3px solid #f59e0b; }
    td {
      padding: 8px 12px;
      border-bottom: 1px solid #e2e8f0;
      color: #334155;
    }
    tr:nth-child(even) td { background: #f8fafc; }

    /* ── Code blocks ── */
    pre, code {
      background: #f1f5f9;
      border-radius: 6px;
      font-family: 'Courier New', monospace;
      font-size: 11.5px;
    }
    pre { padding: 12px 16px; margin: 12px 0; }
    code { padding: 2px 6px; }

    /* ── Blockquotes (used for strategy boxes) ── */
    blockquote {
      border-left: 4px solid #f59e0b;
      padding: 12px 16px;
      margin: 14px 0;
      background: #fffbea;
      color: #52525b;
    }

    /* ── Horizontal rule ── */
    hr {
      border: none;
      border-top: 1px solid #e2e8f0;
      margin: 24px 0;
    }

    /* ── Footer ── */
    .report-footer {
      background: #f8f9ff;
      border-top: 1px solid #e8ecfa;
      padding: 16px 44px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .report-footer .logo-mark {
      width: 24px;
      height: 24px;
      background: #f59e0b;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 900;
      color: #0f172a;
      margin-right: 8px;
      vertical-align: middle;
    }
    .report-footer span {
      font-size: 10px;
      color: #94a3b8;
      vertical-align: middle;
    }
  </style>
</head>
<body>

  <div class="report-header">
    <div class="amber-bar-top"></div>
    <div class="header-inner">
      <div class="brand">Stock<em>Up</em></div>
      <div class="meta">
        Rapport Analytics mensuel<br/>
        <strong style="color:#f59e0b;">${monthName} ${year}</strong><br/>
        Généré le ${new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })}
      </div>
    </div>
    <div class="amber-bar-bottom"></div>
  </div>

  <div class="content">
    ${htmlContent}
  </div>

  <div class="report-footer">
    <div>
      <span class="logo-mark">S</span>
      <span>StockUp — Rapport généré automatiquement par l'agent IA</span>
    </div>
    <span>${monthName} ${year}</span>
  </div>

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
  const htmlContent = await marked(markdown);
  const fullHtml = buildHtml(htmlContent, month, year);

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
      margin: { top: '20px', bottom: '20px', left: '0px', right: '0px' },
    });
    return Buffer.from(pdf);
  } finally {
    await browser.close();
  }
}
