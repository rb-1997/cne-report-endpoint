// CNE留言板舉報接收端 (Vercel serverless function)
// Env vars required: SMTP_USER, SMTP_PASS (Gmail app password), REPORT_TO
const nodemailer = require('nodemailer');

const ALLOWED_ORIGIN = 'https://rb-1997.github.io';

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method' });

  const body = typeof req.body === 'string' ? safeParse(req.body) : (req.body || {});
  // Honeypot: bots fill this hidden field; humans leave it empty.
  if (body.website) return res.status(200).json({ ok: true });

  const target = clip(body.target, 500);   // 被舉報留言（日期/暱稱/內容摘錄）
  const reason = clip(body.reason, 1000);  // 舉報原因
  const contact = clip(body.contact, 200); // 舉報人聯絡（選填）
  if (!target || !reason) return res.status(400).json({ ok: false, error: 'missing fields' });

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  const now = new Date().toLocaleString('zh-HK', { timeZone: 'Asia/Hong_Kong' });
  await transporter.sendMail({
    from: `"CNE留言板舉報" <${process.env.SMTP_USER}>`,
    to: process.env.REPORT_TO,
    subject: '【CNE無人駕駛留言板】收到舉報',
    text: [
      `時間：${now}`,
      '',
      '被舉報留言：',
      target,
      '',
      '舉報原因：',
      reason,
      '',
      `舉報人聯絡：${contact || '（冇留）'}`,
    ].join('\n'),
  });

  return res.status(200).json({ ok: true });
};

function clip(v, max) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}
function safeParse(s) {
  try { return JSON.parse(s); } catch { return {}; }
}
