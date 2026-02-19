import { getMissingSupabaseEnvError, getSupabaseClient } from '@/lib/supabaseClient';

export type UploadFileResult =
  | {
      success: true;
      path: string;
      publicUrl: string;
    }
  | {
      success: false;
      error: string;
    };

function buildFilePath(file: File, folder = 'messages'): string {
  const fileName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
  return `${folder}/${Date.now()}-${fileName}`;
}

export async function uploadFile(file: File, folder?: string): Promise<UploadFileResult> {
  try {
    const envError = getMissingSupabaseEnvError();
    if (envError) {
      return { success: false, error: envError };
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return { success: false, error: 'Supabase client is not initialized.' };
    }

    const filePath = buildFilePath(file, folder);

    const { error: uploadError } = await supabase.storage
      .from('uploads')
      .upload(filePath, file, { upsert: false });

    if (uploadError) {
      return { success: false, error: uploadError.message };
    }

    const { data } = supabase.storage.from('uploads').getPublicUrl(filePath);

    return {
      success: true,
      path: filePath,
      publicUrl: data.publicUrl,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown upload error.';
    return { success: false, error: message };
  }
}
