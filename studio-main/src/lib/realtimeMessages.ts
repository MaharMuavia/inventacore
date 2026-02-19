import { type RealtimeChannel } from '@supabase/supabase-js';
import {
  getMissingSupabaseEnvError,
  getSupabaseClient,
  type MessageRow,
} from '@/lib/supabaseClient';

type MessageInsertListener = (message: MessageRow) => void;

export function subscribeToMessageInserts(listener?: MessageInsertListener): RealtimeChannel {
  const envError = getMissingSupabaseEnvError();
  if (envError) {
    throw new Error(envError);
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase client is not initialized.');
  }

  const channel = supabase
    .channel(`messages-inserts-${Math.random().toString(36).slice(2)}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
      },
      payload => {
        const message = payload.new as MessageRow;
        if (listener) {
          listener(message);
          return;
        }

        console.log('[Supabase Realtime] New message received:', message);
      }
    )
    .subscribe();

  return channel;
}

export async function unsubscribeFromMessageInserts(channel: RealtimeChannel): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return;
  }

  await supabase.removeChannel(channel);
}
