const nodemailer = require('nodemailer');
const env = require('../config/env');
const { escapeHtml } = require('../utils/sanitize');

let cachedTransporter = null;

function isSmtpConfigured() {
  return Boolean(env.smtp.host && env.smtp.user && env.smtp.pass);
}

function getTransporter() {
  if (!isSmtpConfigured()) return null;
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    });
  }
  return cachedTransporter;
}

function buildBrandedEmailLayout({ title, preheader, bodyHtml }) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F5F8FC;font-family:'Segoe UI',Arial,sans-serif;color:#203B60;">
  <div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(preheader || '')}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F5F8FC;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #DCEAF7;box-shadow:0 8px 24px rgba(32,59,96,0.06);">
          <tr>
            <td style="background:linear-gradient(135deg,#203B60 0%,#08A9D5 100%);padding:28px 32px;color:#FFFFFF;">
              <div style="font-size:22px;font-weight:700;letter-spacing:0.3px;">SAS Techs</div>
              <div style="font-size:13px;opacity:0.9;margin-top:4px;">Web Development &amp; Digital Solutions</div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;font-size:15px;line-height:1.65;color:#203B60;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="background:#EAF4FC;padding:20px 32px;font-size:12px;color:#476282;border-top:1px solid #DCEAF7;">
              <div><strong>SAS Techs</strong> &bull; <a href="https://sastechs.in" style="color:#08A9D5;text-decoration:none;">https://sastechs.in</a></div>
              <div style="margin-top:4px;">This is an automated message regarding your enquiry with SAS Techs.</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function sendEmail({ to, subject, html, text }) {
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, reason: 'SMTP not configured' };
  }
  const info = await transporter.sendMail({
    from: `"${env.smtp.fromName}" <${env.smtp.fromEmail}>`,
    to,
    subject,
    html,
    text,
  });
  return { sent: true, messageId: info.messageId };
}

async function sendLeadAcknowledgementEmail(lead) {
  const bodyHtml = `
    <h2 style="margin:0 0 12px;font-size:20px;color:#203B60;">Thank you for contacting SAS Techs, ${escapeHtml(lead.fullName)}!</h2>
    <p style="margin:0 0 16px;">We have received your enquiry and assigned it a reference ID. One of our solution specialists will review your requirements and get back to you shortly.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="10" style="background:#F5F8FC;border-radius:10px;border:1px solid #DCEAF7;margin:16px 0 24px;font-size:14px;">
      <tr><td style="font-weight:600;width:160px;color:#476282;">Reference ID:</td><td><strong>${escapeHtml(lead.leadId)}</strong></td></tr>
      <tr><td style="font-weight:600;color:#476282;">Service:</td><td>${escapeHtml(lead.serviceRequired)}</td></tr>
      <tr><td style="font-weight:600;color:#476282;">Submitted On:</td><td>${new Date(lead.createdAt || Date.now()).toUTCString()}</td></tr>
      ${lead.projectBudget ? `<tr><td style="font-weight:600;color:#476282;">Estimated Budget:</td><td>${escapeHtml(lead.projectBudget)}</td></tr>` : ''}
    </table>
    <p style="margin:0 0 20px;">If you have additional documents or details to share, simply reply to this email with your Reference ID.</p>
    <a href="${escapeHtml(env.clientUrl)}/services" style="display:inline-block;background:#08A9D5;color:#FFFFFF;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:8px;">Explore Our Services</a>
  `;

  const html = buildBrandedEmailLayout({
    title: `Enquiry Received (${lead.leadId}) - SAS Techs`,
    preheader: `We received your enquiry (${lead.leadId}) for ${lead.serviceRequired}.`,
    bodyHtml,
  });

  return sendEmail({
    to: lead.email,
    subject: `We received your enquiry [${lead.leadId}] - SAS Techs`,
    html,
    text: `Thank you for contacting SAS Techs, ${lead.fullName}. Reference ID: ${lead.leadId}. Service: ${lead.serviceRequired}. Our team will respond shortly.`,
  });
}

async function sendAdminLeadNotificationEmail(lead, recipientEmail) {
  const to = recipientEmail || env.adminNotificationEmail;
  if (!to) return { sent: false, reason: 'No admin notification email set' };

  const bodyHtml = `
    <h2 style="margin:0 0 12px;font-size:20px;color:#203B60;">New Client Lead Received</h2>
    <p style="margin:0 0 16px;">A new enquiry was submitted via the <strong>${escapeHtml(lead.formType)}</strong> form on the SAS Techs website.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="10" style="background:#F5F8FC;border-radius:10px;border:1px solid #DCEAF7;margin:16px 0 24px;font-size:14px;">
      <tr><td style="font-weight:600;width:160px;color:#476282;">Lead ID:</td><td><strong>${escapeHtml(lead.leadId)}</strong></td></tr>
      <tr><td style="font-weight:600;color:#476282;">Full Name:</td><td>${escapeHtml(lead.fullName)}</td></tr>
      <tr><td style="font-weight:600;color:#476282;">Email:</td><td><a href="mailto:${escapeHtml(lead.email)}" style="color:#08A9D5;">${escapeHtml(lead.email)}</a></td></tr>
      <tr><td style="font-weight:600;color:#476282;">Mobile:</td><td>${escapeHtml(lead.mobile)}</td></tr>
      <tr><td style="font-weight:600;color:#476282;">Company:</td><td>${escapeHtml(lead.companyName || 'N/A')}</td></tr>
      <tr><td style="font-weight:600;color:#476282;">Service Required:</td><td>${escapeHtml(lead.serviceRequired)}</td></tr>
      <tr><td style="font-weight:600;color:#476282;">Project Budget:</td><td>${escapeHtml(lead.projectBudget || 'Not specified')}</td></tr>
      <tr><td style="font-weight:600;color:#476282;">Preferred Date:</td><td>${escapeHtml(lead.preferredDate || 'N/A')}</td></tr>
      <tr><td style="font-weight:600;color:#476282;vertical-align:top;">Description:</td><td>${escapeHtml(lead.projectDescription || 'No description provided.')}</td></tr>
    </table>
    <a href="${escapeHtml(env.clientUrl)}/admin/leads" style="display:inline-block;background:#203B60;color:#FFFFFF;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:8px;">Open Lead in Admin Dashboard</a>
  `;

  const html = buildBrandedEmailLayout({
    title: `New Lead ${lead.leadId}: ${lead.serviceRequired}`,
    preheader: `${lead.fullName} submitted an enquiry for ${lead.serviceRequired}`,
    bodyHtml,
  });

  return sendEmail({
    to,
    subject: `[New Lead ${lead.leadId}] ${lead.fullName} - ${lead.serviceRequired}`,
    html,
    text: `New Lead ${lead.leadId}: ${lead.fullName} (${lead.email}, ${lead.mobile}) requested ${lead.serviceRequired}.`,
  });
}

async function sendAdminPasswordResetEmail({ to, name, resetUrl }) {
  const bodyHtml = `
    <h2 style="margin:0 0 12px;font-size:20px;color:#203B60;">Admin Password Reset Request</h2>
    <p style="margin:0 0 16px;">Hello ${escapeHtml(name)},</p>
    <p style="margin:0 0 20px;">We received a request to reset your SAS Techs Admin Dashboard password. This link expires in 30 minutes.</p>
    <a href="${escapeHtml(resetUrl)}" style="display:inline-block;background:#08A9D5;color:#FFFFFF;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:8px;">Reset Admin Password</a>
    <p style="margin:20px 0 0;font-size:13px;color:#476282;">If you did not request this change, you can safely ignore this email.</p>
  `;

  const html = buildBrandedEmailLayout({
    title: 'Reset Admin Password - SAS Techs',
    preheader: 'Password reset link for your SAS Techs admin account.',
    bodyHtml,
  });

  return sendEmail({
    to,
    subject: 'SAS Techs Admin Password Reset',
    html,
    text: `Reset your SAS Techs admin password using this link (valid 30 minutes): ${resetUrl}`,
  });
}

module.exports = {
  isSmtpConfigured,
  sendEmail,
  sendLeadAcknowledgementEmail,
  sendAdminLeadNotificationEmail,
  sendAdminPasswordResetEmail,
};
