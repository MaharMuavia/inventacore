import type { MessageInsert, MessageRow } from '@/lib/supabaseClient';

export type SendMessageInput = MessageInsert;

export type SendMessageResult =
  | { success: true; data: MessageRow }
  | { success: false; error: string };

export async function sendMessage(input: SendMessageInput): Promise<SendMessageResult> {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    });

    const result = (await response.json()) as
      | { success: true; data: MessageRow }
      | { success: false; error: string };

    if (!response.ok || !result.success) {
      return {
        success: false,
        error: result.success ? 'Unable to submit the form.' : result.error,
      };
    }

    return result;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error while saving message.';
    return { success: false, error: message };
  }
}
