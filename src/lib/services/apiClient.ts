import type { ContactInput, NewsletterInput } from '@/src/lib/validation/schemas';

export interface NewsletterApiResponse {
  ok: boolean;
  mode: 'resend' | 'local-demo';
  duplicate?: boolean;
  message: string;
}

export interface ContactApiResponse {
  ok: boolean;
  mode: 'resend' | 'local-demo';
  referenceId?: string;
  message: string;
}

export async function submitNewsletterSubscription(
  payload: NewsletterInput,
): Promise<NewsletterApiResponse> {
  try {
    const response = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as NewsletterApiResponse;
    if (!response.ok) {
      return {
        ok: false,
        mode: data.mode ?? 'local-demo',
        message: data.message || 'Unable to process subscription right now.',
      };
    }
    return data;
  } catch {
    return {
      ok: false,
      mode: 'local-demo',
      message: 'Network request could not reach the server. Your local preferences remain unchanged.',
    };
  }
}

export async function submitContactMessage(payload: ContactInput): Promise<ContactApiResponse> {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as ContactApiResponse;
    if (!response.ok) {
      return {
        ok: false,
        mode: data.mode ?? 'local-demo',
        message: data.message || 'Unable to send your message right now.',
      };
    }
    return data;
  } catch {
    return {
      ok: false,
      mode: 'local-demo',
      message: 'Network error while reaching the editorial desk endpoint. Please try again.',
    };
  }
}
