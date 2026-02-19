import {
  getMissingSupabaseEnvError,
  getSupabaseClient,
  type MessageInsert,
  type MessageRow,
} from '@/lib/supabaseClient';

export type SendMessageInput = MessageInsert;

export type SendMessageResult =
  | { success: true; data: MessageRow }
  | { success: false; error: string };

export async function sendMessage(input: SendMessageInput): Promise<SendMessageResult> {
  try {
    const envError = getMissingSupabaseEnvError();
    if (envError) {
      return { success: false, error: envError };
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return { success: false, error: 'Supabase client is not initialized.' };
    }

    const payload: MessageInsert = {
      full_name: input.full_name.trim(),
      email: input.email.trim(),
      message: input.message.trim(),
    };

    const { data, error } = await supabase
      .from('messages')
      .insert([payload])
      .select()
      .single();

    if (error) {
      return { success: false, error: error.message };
    }

    if (!data) {
      return { success: false, error: 'No message row was returned from Supabase.' };
    }

    return { success: true, data: data as MessageRow };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error while saving message.';
    return { success: false, error: message };
  }
}
