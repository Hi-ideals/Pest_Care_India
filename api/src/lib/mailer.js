import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

function buildTransport() {
  if (env.smtp.host) {
    return nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.port === 465,
      auth: env.smtp.user ? { user: env.smtp.user, pass: env.smtp.pass } : undefined,
    });
  }

  // No SMTP configured: fall back to a JSON transport so the app still runs
  // in local dev and logs the message that would have been sent.
  return nodemailer.createTransport({ jsonTransport: true });
}

const transport = buildTransport();

export async function sendLeadNotification(lead) {
  if (!env.leadNotificationEmail) return;

  const info = await transport.sendMail({
    from: env.smtp.from,
    to: env.leadNotificationEmail,
    subject: `New lead: ${lead.name} (${lead.source})`,
    text: [
      `Name: ${lead.name}`,
      `Phone: ${lead.phone}`,
      `Email: ${lead.email || '-'}`,
      `Property type: ${lead.propertyType}`,
      `Source: ${lead.source}`,
      `Message: ${lead.message || '-'}`,
    ].join('\n'),
  });

  if (!env.smtp.host) {
    console.log('[mailer] SMTP not configured, logged lead notification instead of sending:', info.message);
  }
}

export async function sendJobApplicationNotification(application, resumePath) {
  const to = env.leadNotificationEmail;
  if (!to) return;

  const info = await transport.sendMail({
    from: env.smtp.from,
    to,
    subject: `New job application: ${application.name} — ${application.position}`,
    text: [
      `Name: ${application.name}`,
      `Position: ${application.position}`,
      `Phone: ${application.phone}`,
      `Email: ${application.email}`,
      `Experience: ${application.experience || '-'}`,
      `Message: ${application.message || '-'}`,
    ].join('\n'),
    attachments: resumePath ? [{ filename: 'resume.pdf', path: resumePath }] : undefined,
  });

  if (!env.smtp.host) {
    console.log('[mailer] SMTP not configured, logged job application notification instead of sending:', info.message);
  }
}
