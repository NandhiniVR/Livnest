const nodemailer = require('nodemailer');

function esc(str) {
  return String(str).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}

function parseBody(body) {
  if (!body) return {};
  if (typeof body === 'string') {
    try { return JSON.parse(body); } catch (e) { return {}; }
  }
  return body;
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const toEmail = process.env.QUOTE_TO_EMAIL || smtpUser;

  if (!smtpUser || !smtpPass) {
    return res.status(500).json({
      success: false,
      message: 'SMTP is not configured on the server.'
    });
  }

  const data = parseBody(req.body);
  const name = String(data.name || '').trim();
  const phone = String(data.phone || '').trim();
  const email = String(data.email || '').trim();
  const message = String(data.message || '').trim();

  if (name.length < 2 || phone.replace(/\D/g, '').length < 10 || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please provide your name, a valid phone number, and a message.'
    });
  }

  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.'
    });
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: port,
    secure: port === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  });

  const subject = 'LIVNEST quotation request from ' + name;
  const hasContact = message.includes('Name:') && message.includes('Phone:');
  const contactText = hasContact
    ? []
    : ['Name: ' + name, 'Phone: ' + phone, 'Email: ' + email, ''];
  const textBody = [
    'New quotation request from LIVNEST website',
    '',
    ...contactText,
    message
  ].join('\n');

  const contactHtml = hasContact
    ? ''
    : '<p><strong>Name:</strong> ' + esc(name) + '<br>' +
      '<strong>Phone:</strong> ' + esc(phone) + '<br>' +
      '<strong>Email:</strong> ' + esc(email) + '</p>';
  const htmlBody =
    '<h3>New quotation request from LIVNEST website</h3>' +
    contactHtml +
    '<pre style="font-family:inherit;white-space:pre-wrap">' + esc(message) + '</pre>';

  try {
    await transporter.sendMail({
      from: '"LIVNEST Website" <' + smtpUser + '>',
      to: toEmail,
      replyTo: email,
      subject: subject,
      text: textBody,
      html: htmlBody
    });
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('SMTP send failed:', err);
    return res.status(502).json({
      success: false,
      message: 'Failed to send email via SMTP.'
    });
  }
};
