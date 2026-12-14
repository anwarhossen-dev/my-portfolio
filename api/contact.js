import nodemailer from 'nodemailer';

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const gmailUser = process.env.GMAIL_USER || 'anwarhossendeveloper21@gmail.com';
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

  if (!gmailPass) {
    return res.status(503).json({ success: false, message: 'Gmail SMTP is not configured' });
  }

  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Name, email, and message are required' });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject || 'Portfolio Contact');
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

    await transporter.sendMail({
      from: `"${name.replace(/"/g, '')} (Portfolio)" <${gmailUser}>`,
      to: gmailUser,
      replyTo: email,
      subject: `Portfolio Inquiry: ${subject || `Message from ${name}`}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || 'Portfolio Contact'}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
          <div style="background: #0f172a; color: #ffffff; padding: 16px 20px;">
            <h2 style="margin: 0; font-size: 18px;">New Portfolio Message</h2>
          </div>
          <div style="padding: 20px; color: #1e293b; line-height: 1.6;">
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
            <p style="margin-bottom: 4px;"><strong>Message:</strong></p>
            <p style="background: #f8fafc; padding: 12px; border-radius: 8px; margin-top: 4px;">${safeMessage}</p>
          </div>
        </div>
      `,
    });

    return res.status(200).json({ success: true, service: 'Gmail SMTP' });
  } catch (error) {
    console.error('Gmail SMTP error:', error?.message || error);
    return res.status(500).json({ success: false, message: 'Failed to send email via Gmail SMTP' });
  }
}
