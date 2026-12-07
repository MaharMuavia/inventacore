import { academy } from './site';

const consultationMessage = [
  'Hello InventaCore Academy,',
  'I am interested in the Forward Deployed Engineer — Elite Professional Program.',
  'I would like to discuss the curriculum, program fee, admission requirements, personalized mentorship and upcoming enrollment opportunities.',
  'Please provide further details.',
  'Thank you.',
].join('\n\n');

export const courseInquiryMessage =
  'Hello InventaCore Academy, I’m interested in your AI courses. Could you share which learning paths are available, the prerequisites, and how to enroll?';

export function buildWhatsAppUrl(
  number: string | undefined,
  message: string = consultationMessage,
): string | null {
  const internationalNumber = number?.trim();
  if (!internationalNumber || !/^\+[1-9]\d{7,14}$/.test(internationalNumber)) {
    return null;
  }

  return `https://wa.me/${internationalNumber.slice(1)}?text=${encodeURIComponent(message)}`;
}

export const consultationLimits = { name: 80, question: 400 };

export function buildConsultationEmail(
  input: { name: string; question: string },
): string | null {
  const name = input.name.trim();
  const question = input.question.trim();

  if (!name || name.length > consultationLimits.name || !question || question.length > consultationLimits.question) {
    return null;
  }

  const subject = 'InventaCore Academy Elite consultation';
  const body = [
    'Hello InventaCore Academy,',
    'I would like to discuss the Forward Deployed Engineer program.',
    question,
    name,
  ].join('\r\n\r\n');

  return `mailto:${academy.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
