import nodemailer from 'nodemailer';
import crypto from 'crypto';

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const formatIcsDate = (date) =>
  date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

const buildIcsInvite = ({ uid, startDate, endDate, summary, description, location, organizerEmail, attendeeEmail, attendeeName }) => {
  const dtStamp = formatIcsDate(new Date());
  const dtStart = formatIcsDate(startDate);
  const dtEnd = formatIcsDate(endDate);
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MD Anwar Hossen Portfolio//Consultation Booking//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description.replace(/\n/g, '\\n')}`,
    `LOCATION:${location}`,
    `ORGANIZER;CN=MD. Anwar Hossen:mailto:${organizerEmail}`,
    `ATTENDEE;CN=${attendeeName};RSVP=TRUE:mailto:${attendeeEmail}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const gmailUser = process.env.GMAIL_USER || 'anwarhossendeveloper21@gmail.com';
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

  if (!gmailPass) {
    return res.status(503).json({ success: false, message: 'Gmail SMTP is not configured' });
  }

  const { type, name, email, subject, message, preferredDate, preferredTime, timeZone, agenda } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ success: false, message: 'Name and email are required' });
  }

  if (type !== 'booking' && !message) {
    return res.status(400).json({ success: false, message: 'Message is required' });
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

    if (type === 'booking') {
      const roomToken = crypto.randomBytes(4).toString('hex');
      const meetingLink = `https://meet.jit.si/Anwar-Consultation-${roomToken}`;
      const scheduleDate = preferredDate || new Date(Date.now() + 86400000).toISOString().slice(0, 10);
      const scheduleTime = preferredTime || '20:00';
      const tz = timeZone || 'Asia/Dhaka';
      const topic = agenda || 'Project Consultation';

      // Parse start/end for ICS (fallback to UTC+6 Dhaka offset if valid date+time)
      const parsedStart = new Date(`${scheduleDate}T${scheduleTime}:00+06:00`);
      const startDate = Number.isNaN(parsedStart.getTime()) ? new Date(Date.now() + 86400000) : parsedStart;
      const endDate = new Date(startDate.getTime() + 30 * 60 * 1000);

      const icsContent = buildIcsInvite({
        uid: `anwar-meeting-${roomToken}@anwarhossen.vercel.app`,
        startDate,
        endDate,
        summary: `Consultation: ${name} & MD. Anwar Hossen`,
        description: `Agenda: ${topic}\\nJoin Video Meeting: ${meetingLink}`,
        location: meetingLink,
        organizerEmail: gmailUser,
        attendeeEmail: email,
        attendeeName: name,
      });

      const icsAttachment = {
        filename: 'meeting-invite.ics',
        content: icsContent,
        contentType: 'text/calendar; charset=utf-8; method=REQUEST',
      };

      const safeTopic = escapeHtml(topic);
      const safeDate = escapeHtml(scheduleDate);
      const safeTime = escapeHtml(scheduleTime);
      const safeTz = escapeHtml(tz);

      // 1. Notification email to Anwar
      await transporter.sendMail({
        from: `"${name.replace(/"/g, '')} (Portfolio Booking)" <${gmailUser}>`,
        to: gmailUser,
        replyTo: email,
        subject: `New Meeting Scheduled: ${name} (${scheduleDate} at ${scheduleTime})`,
        text: `New meeting scheduled!\n\nClient: ${name}\nEmail: ${email}\nDate: ${scheduleDate}\nTime: ${scheduleTime} (${tz})\nAgenda: ${topic}\nMeeting Link: ${meetingLink}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
            <div style="background: #0f172a; color: #ffffff; padding: 16px 20px;">
              <h2 style="margin: 0; font-size: 18px;">New Meeting Scheduled</h2>
            </div>
            <div style="padding: 20px; color: #1e293b; line-height: 1.6;">
              <p><strong>Client:</strong> ${safeName} (<a href="mailto:${safeEmail}">${safeEmail}</a>)</p>
              <p><strong>Date &amp; Time:</strong> ${safeDate} at ${safeTime} (${safeTz})</p>
              <p><strong>Agenda:</strong> ${safeTopic}</p>
              <div style="margin: 20px 0;">
                <a href="${meetingLink}" style="display: inline-block; background: #0284c7; color: #ffffff; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: bold;">Join Video Meeting</a>
              </div>
              <p style="font-size: 13px; color: #475569;">Meeting Link: <a href="${meetingLink}">${meetingLink}</a></p>
            </div>
          </div>
        `,
        attachments: [icsAttachment],
      });

      // 2. Confirmation email with Meeting Link & Calendar Invite to Visitor
      await transporter.sendMail({
        from: `"MD. Anwar Hossen" <${gmailUser}>`,
        to: email,
        replyTo: gmailUser,
        subject: `Meeting Confirmed with MD. Anwar Hossen — ${scheduleDate} at ${scheduleTime}`,
        text: `Hi ${name},\n\nYour consultation meeting with MD. Anwar Hossen is scheduled.\n\nDate: ${scheduleDate}\nTime: ${scheduleTime} (${tz})\nAgenda: ${topic}\nJoin Video Meeting: ${meetingLink}\n\nBest regards,\nMD. Anwar Hossen\nhttps://anwarhossen.vercel.app`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
            <div style="background: #0f172a; color: #ffffff; padding: 16px 20px;">
              <h2 style="margin: 0; font-size: 18px;">Meeting Confirmed with MD. Anwar Hossen</h2>
            </div>
            <div style="padding: 20px; color: #1e293b; line-height: 1.6;">
              <p>Hi <strong>${safeName}</strong>,</p>
              <p>Thank you for scheduling a consultation! Here are your meeting details:</p>
              <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0; margin: 14px 0;">
                <p style="margin: 4px 0;"><strong>Date:</strong> ${safeDate}</p>
                <p style="margin: 4px 0;"><strong>Time:</strong> ${safeTime} (${safeTz})</p>
                <p style="margin: 4px 0;"><strong>Agenda:</strong> ${safeTopic}</p>
              </div>
              <div style="margin: 20px 0;">
                <a href="${meetingLink}" style="display: inline-block; background: #0284c7; color: #ffffff; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: bold;">Join Video Meeting</a>
              </div>
              <p style="font-size: 13px; color: #475569;">Direct Link: <a href="${meetingLink}">${meetingLink}</a></p>
              <p style="font-size: 13px; color: #475569;">A calendar invite (.ics) is attached so you can add this meeting directly to your calendar.</p>
            </div>
          </div>
        `,
        attachments: [icsAttachment],
      });

      return res.status(200).json({
        success: true,
        service: 'Gmail SMTP',
        meetingLink,
        scheduledDate: scheduleDate,
        scheduledTime: scheduleTime,
      });
    }

    // Standard Contact Form Email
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
