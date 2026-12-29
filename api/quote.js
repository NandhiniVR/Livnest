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

  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email address.'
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
  const cleanMessage = message
    .replace(/\r?\n?(?:Name|பெயர்):\s*[^\r\n]*\r?\n(?:Phone|தொலைபேசி):\s*[^\r\n]*(?:\r?\n(?:Email|மின்னஞ்சல்):\s*[^\r\n]*)?\r?\n?/i, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  const textBody = [
    'New quotation request from LIVNEST website',
    '',
    'Name: ' + name,
    'Phone: ' + phone,
    'Email: ' + (email || 'Not provided'),
    '',
    cleanMessage
  ].join('\n');

  const htmlBody =
    '<h3>New quotation request from LIVNEST website</h3>' +
    '<p><strong>Name:</strong> ' + esc(name) + '<br>' +
    '<strong>Phone:</strong> ' + esc(phone) + '<br>' +
    '<strong>Email:</strong> ' + esc(email || 'Not provided') + '</p>' +
    '<pre style="font-family:inherit;white-space:pre-wrap">' + esc(cleanMessage) + '</pre>';

  try {
    await transporter.sendMail({
      from: '"LIVNEST Website" <' + smtpUser + '>',
      to: toEmail,
      replyTo: email || undefined,
      subject: subject,
      text: textBody,
      html: htmlBody
    });

    if (email) {

    const isTa = data.lang === 'ta';
    const siteUrl = (process.env.SITE_URL || 'https://livnest.vercel.app').replace(/\/+$/, '');
    const logoUrl = siteUrl + '/assets/logo/livnest-logo.png';
    const storeAddrEn = 'Livnest, Mantharalaya complex, 1/1-A2, Anna Nagar, Srirangam, Trichy-6';
    const storeAddrTa = 'Livnest, மந்த்ராலயா காம்ப்ளெக்ஸ், 1/1-A2, அண்ணா நகர், ஸ்ரீரங்கம், திருச்சி - 6';
    const itemLines = cleanMessage
      .split(/\r?\n/)
      .filter(function (line) { return /^\d+\.\s+/.test(line.trim()); });
    const summaryText = itemLines.length ? itemLines.join('\n') : cleanMessage;
    const replySubject = isTa
      ? 'உங்கள் விலை கோரிக்கை பெறப்பட்டது — LIVNEST'
      : 'We received your quotation request — LIVNEST';
    const replyText = isTa
      ? [
          'வணக்கம் ' + name + ',',
          '',
          'LIVNEST-ல் விலை விவரம் கேட்டமைக்கு நன்றி! உங்கள் கோரிக்கை எங்களுக்குக் கிடைத்துள்ளது. முடிந்தவரை விரைவில் பொருட்களின் இருப்பு மற்றும் விலை விவரங்களை உங்களுக்கு அனுப்புவோம்.',
          '',
          'நீங்கள் கேட்ட பொருட்கள்:',
          summaryText,
          '',
          'அவசரத் தேவைகளுக்கு எங்களை நேரடியாகத் தொடர்பு கொள்ளலாம்:',
          'தொலைபேசி / WhatsApp: 99441 99970',
          'மின்னஞ்சல்: ' + toEmail,
          'இணையதளம்: ' + siteUrl,
          'முகவரி: ' + storeAddrTa,
          '',
          'நன்றியுடன்,',
          'LIVNEST — The Kitchen Experience'
        ].join('\n')
      : [
          'Hi ' + name + ',',
          '',
          'Thank you for asking LIVNEST for a quotation! We have received your request and will get back to you with availability and prices as soon as possible.',
          '',
          'Items requested:',
          summaryText,
          '',
          'For urgent queries, feel free to reach us directly:',
          'Phone / WhatsApp: 99441 99970',
          'Email: ' + toEmail,
          'Website: ' + siteUrl,
          'Address: ' + storeAddrEn,
          '',
          'Warm regards,',
          'LIVNEST — The Kitchen Experience'
        ].join('\n');

    const logoHeader =
      '<div style="padding:14px 0 18px;border-bottom:1px solid #d8e2e8;margin-bottom:16px">' +
      '<a href="' + esc(siteUrl) + '" style="text-decoration:none">' +
      '<img src="' + esc(logoUrl) + '" alt="LIVNEST - The Kitchen Experience" width="210" style="display:block;max-width:100%;height:auto;border:0">' +
      '</a></div>';

    const replyHtml = isTa
      ? '<div style="font-family:Arial,sans-serif;color:#0E3854;line-height:1.7;max-width:560px">' +
        logoHeader +
        '<p>வணக்கம் <strong>' + esc(name) + '</strong>,</p>' +
        '<p><strong>LIVNEST</strong>-ல் விலை விவரம் கேட்டமைக்கு நன்றி! உங்கள் கோரிக்கை எங்களுக்குக் கிடைத்துள்ளது. முடிந்தவரை விரைவில் பொருட்களின் இருப்பு மற்றும் விலை விவரங்களை உங்களுக்கு அனுப்புவோம்.</p>' +
        '<p><strong>நீங்கள் கேட்ட பொருட்கள்:</strong></p>' +
        '<pre style="font-family:inherit;white-space:pre-wrap;background:#F9F8F6;padding:12px 14px;border-radius:10px;border:1px solid #d8e2e8">' + esc(summaryText) + '</pre>' +
        '<p>அவசரத் தேவைகளுக்கு எங்களை நேரடியாகத் தொடர்பு கொள்ளலாம்:<br>' +
        '<strong>தொலைபேசி / WhatsApp:</strong> 99441 99970<br>' +
        '<strong>மின்னஞ்சல்:</strong> ' + esc(toEmail) + '<br>' +
        '<strong>இணையதளம்:</strong> <a href="' + esc(siteUrl) + '" style="color:#3A7198">' + esc(siteUrl) + '</a><br>' +
        '<strong>முகவரி:</strong> ' + esc(storeAddrTa) + '</p>' +
        '<p>நன்றியுடன்,<br><strong>LIVNEST</strong> — The Kitchen Experience</p>' +
        '</div>'
      : '<div style="font-family:Arial,sans-serif;color:#0E3854;line-height:1.6;max-width:560px">' +
        logoHeader +
        '<p>Hi <strong>' + esc(name) + '</strong>,</p>' +
        '<p>Thank you for asking <strong>LIVNEST</strong> for a quotation! We have received your request and will get back to you with availability and prices as soon as possible.</p>' +
        '<p><strong>Items requested:</strong></p>' +
        '<pre style="font-family:inherit;white-space:pre-wrap;background:#F9F8F6;padding:12px 14px;border-radius:10px;border:1px solid #d8e2e8">' + esc(summaryText) + '</pre>' +
        '<p>For urgent queries, feel free to reach us directly:<br>' +
        '<strong>Phone / WhatsApp:</strong> 99441 99970<br>' +
        '<strong>Email:</strong> ' + esc(toEmail) + '<br>' +
        '<strong>Website:</strong> <a href="' + esc(siteUrl) + '" style="color:#3A7198">' + esc(siteUrl) + '</a><br>' +
        '<strong>Address:</strong> ' + esc(storeAddrEn) + '</p>' +
        '<p>Warm regards,<br><strong>LIVNEST</strong> — The Kitchen Experience</p>' +
        '</div>';

      try {
        await transporter.sendMail({
          from: '"LIVNEST" <' + smtpUser + '>',
          to: email,
          replyTo: toEmail,
          subject: replySubject,
          text: replyText,
          html: replyHtml
        });
      } catch (replyErr) {
        console.error('Customer auto-reply failed:', replyErr);
      }
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('SMTP send failed:', err);
    return res.status(502).json({
      success: false,
      message: 'Failed to send email via SMTP.'
    });
  }
};
