export const contactEmailAddress = 'contact@inventacore.org';

export function buildContactMailtoUrl() {
  const subject = 'Project Inquiry - InventaCore';
  const body = [
    'Hi InventaCore Team,',
    '',
    'I am interested in your services.',
    '',
    'Project details:',
    '',
    'Name: ',
    'Company: ',
    'Service Needed: ',
    'Budget: ',
    '',
    'Looking forward to hearing from you.',
  ].join('\n');

  return `mailto:${contactEmailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}