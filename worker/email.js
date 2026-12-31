// How an order email looks: one right-to-left layout for every message, ending with the
// Bitcoin 21 signature (logo, name, links). A message is a list of parts, and the same list
// makes both the designed version and the plain-text version, so the two always say the same.
//
// Mail apps ignore stylesheets, so every style is written on its element. Every value is
// escaped: a client's words can never become markup.

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Tahoma,'Noto Sans Arabic',sans-serif";

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ENTITIES[c]);

// Latin text inside an Arabic line (an order number, an address, "$50") keeps its own order.
const ltr = (s) => `<span dir="ltr" style="unicode-bidi:isolate;">${escapeHtml(s)}</span>`;

const SIGNATURE = [
  `<table dir="rtl" align="right" cellpadding="0" cellspacing="0" border="0" style="margin-left:auto;margin-right:0;border-collapse:collapse;font-family:${FONT};color:#1f2937;">`,
  '<tr>',
  '<td style="padding:0 0 0 14px;vertical-align:middle;"><a href="https://bitcoin21.io"><img src="https://bitcoin21.io/icon-512.png" width="64" height="64" alt="بيتكوين 21" style="display:block;width:64px;height:64px;border:0;border-radius:12px;"></a></td>',
  '<td style="padding:0 14px 0 0;vertical-align:middle;border-right:2px solid #f7931a;">',
  '<div style="font-size:16px;font-weight:bold;color:#111827;line-height:22px;">بيتكوين 21</div>',
  '<div style="font-size:13px;color:#4b5563;line-height:20px;">المصدر العربي الأول لأخبار البيتكوين وتقنياته</div>',
  '<div style="font-size:13px;line-height:22px;padding-top:4px;"><a href="https://bitcoin21.io" style="color:#d97706;text-decoration:none;font-weight:bold;">bitcoin21.io</a><span style="color:#9ca3af;">&nbsp;|&nbsp;</span><a href="https://x.com/Bitcoin21_ar" style="color:#d97706;text-decoration:none;">X: @bitcoin21_ar</a><span style="color:#9ca3af;">&nbsp;|&nbsp;</span><a href="https://www.youtube.com/@Bitcoin21_ar" style="color:#d97706;text-decoration:none;">YouTube</a></div>',
  '<div style="font-size:12px;line-height:18px;"><a href="mailto:info@bitcoin21.io" style="color:#6b7280;text-decoration:none;">info@bitcoin21.io</a></div>',
  '</td>',
  '</tr>',
  '</table>',
].join('');

const LABEL_CELL = 'padding:8px 0 8px 16px;border-bottom:1px solid #e5e7eb;color:#6b7280;font-size:13px;white-space:nowrap;vertical-align:top;text-align:right;';
const VALUE_CELL = 'padding:8px 0;border-bottom:1px solid #e5e7eb;color:#111827;font-size:15px;font-weight:bold;width:100%;text-align:right;';

const html = {
  // The headline of the message.
  h: (text) => `<div style="font-size:22px;font-weight:bold;color:#111827;line-height:32px;padding:0 0 12px;">${escapeHtml(text)}</div>`,
  // A table of facts: [label, value, 'ltr' when the value is Latin].
  rows: (rows) =>
    '<table dir="rtl" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;width:100%;margin:0 0 18px;">' +
    rows
      .map(([label, value, kind]) => `<tr><td style="${LABEL_CELL}">${escapeHtml(label)}</td><td style="${VALUE_CELL}">${kind === 'ltr' ? ltr(value) : escapeHtml(value)}</td></tr>`)
      .join('') +
    '</table>',
  p: (text) => `<div style="padding:0 0 14px;">${escapeHtml(text)}</div>`,
  small: (text) => `<div style="padding:0 0 12px;font-size:13px;line-height:22px;color:#6b7280;">${escapeHtml(text)}</div>`,
  // A small heading above a block.
  label: (text) => `<div style="padding:4px 0 6px;font-size:13px;font-weight:bold;color:#6b7280;">${escapeHtml(text)}</div>`,
  // Something to copy exactly, such as a Lightning invoice.
  code: (text) =>
    `<div dir="ltr" style="margin:0 0 14px;padding:12px 14px;background:#f3f4f6;border-radius:10px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;line-height:20px;color:#111827;text-align:left;word-break:break-all;">${escapeHtml(text)}</div>`,
  button: ([label, href]) =>
    `<div style="padding:2px 0 18px;"><a href="${escapeHtml(href)}" style="display:inline-block;padding:11px 24px;border-radius:999px;background:#111827;color:#ffffff;font-size:15px;font-weight:bold;text-decoration:none;">${escapeHtml(label)}</a></div>`,
  // The client's own words, kept line by line.
  quote: (text) => `<div style="margin:0 0 16px;padding:6px 14px 6px 0;border-right:3px solid #f7931a;color:#111827;white-space:pre-wrap;">${escapeHtml(text)}</div>`,
};

const plain = {
  h: (text) => text,
  rows: (rows) => rows.map(([label, value]) => `${label}: ${value}`).join('\n'),
  p: (text) => text,
  small: (text) => text,
  label: (text) => `${text}:`,
  code: (text) => text,
  button: ([label, href]) => `${label}: ${href}`,
  quote: (text) => text,
};

const kindOf = (part) => Object.keys(part)[0];

/** Turns a list of parts into { html, text }. */
export function renderEmail(parts) {
  const body = parts.map((part) => html[kindOf(part)](part[kindOf(part)])).join('');
  return {
    html:
      // The left margin pushes the block to the right edge, also in a mail app set to English.
      `<div dir="rtl" lang="ar" style="max-width:560px;margin:0 0 0 auto;padding:8px 4px;text-align:right;font-family:${FONT};font-size:15px;line-height:26px;color:#1f2937;">` +
      body +
      '<div style="margin:10px 0 18px;border-top:1px solid #e5e7eb;font-size:0;line-height:0;">&nbsp;</div>' +
      SIGNATURE +
      '</div>',
    text: parts.map((part) => plain[kindOf(part)](part[kindOf(part)])).join('\n\n') + '\n\nبيتكوين 21\nhttps://bitcoin21.io',
  };
}
