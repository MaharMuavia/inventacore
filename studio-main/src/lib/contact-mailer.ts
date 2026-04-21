import nodemailer from 'nodemailer';

import { contactEmailAddress } from '@/lib/contact-link';

type ContactNotificationInput = {
  fullName: string;
  email: string;
  message: string;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

function createTransport() {
  const host = getRequiredEnv('SMTP_HOST');
  const port = Number(process.env.SMTP_PORT ?? '587');
  const user = getRequiredEnv('SMTP_USER');
  const password = getRequiredEnv('SMTP_PASSWORD');
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass: password,
    },
  });
}

export async function sendContactNotificationEmail({
  fullName,
  email,
  message,
}: ContactNotificationInput) {
  const transport = createTransport();
  const fromAddress = process.env.CONTACT_EMAIL_FROM ?? process.env.SMTP_USER;
  const toAddress = process.env.CONTACT_EMAIL_TO ?? contactEmailAddress;

  if (!fromAddress) {
    throw new Error('Missing environment variable: CONTACT_EMAIL_FROM or SMTP_USER');
  }

  const subject = `New website inquiry from ${fullName}`;
  const text = [
    `New lead received from ${fullName}`,
    `Email: ${email}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
      <h2 style="margin: 0 0 16px;">New website inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
      <p><strong>Email:</strong> <a href="mailto:${encodeURIComponent(email)}">${escapeHtml(email)}</a></p>
      <p style="margin: 20px 0 8px;"><strong>Message</strong></p>
      <div style="white-space: pre-wrap; padding: 16px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb;">${escapeHtml(message)}</div>
    </div>
  `;

  await transport.sendMail({
    from: fromAddress,
    to: toAddress,
    replyTo: email,
    subject,
    text,
    html,
  });
}