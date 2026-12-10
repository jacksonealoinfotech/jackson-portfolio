export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** honeypot — must stay empty */
  company?: string;
}

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the form (client) and the route handler (server). */
export function validateContact(data: Partial<ContactPayload>): ContactErrors {
  const errors: ContactErrors = {};
  const name = data.name?.trim() ?? '';
  const email = data.email?.trim() ?? '';
  const subject = data.subject?.trim() ?? '';
  const message = data.message?.trim() ?? '';

  if (name.length < 2) errors.name = 'Please enter your name.';
  else if (name.length > 100) errors.name = 'That name is a little long.';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  else if (email.length > 200) errors.email = 'That email is a little long.';
  if (subject.length < 3) errors.subject = 'Add a short subject.';
  else if (subject.length > 150) errors.subject = 'Keep the subject under 150 characters.';
  if (message.length < 20) errors.message = 'Tell me a bit more — at least 20 characters.';
  else if (message.length > 5000) errors.message = 'Please keep it under 5,000 characters.';
  return errors;
}
