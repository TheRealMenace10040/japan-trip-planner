import type { Attachment } from '../types';
import { supabase } from './supabase';

const BUCKET = 'attachments';
const SIGNED_URL_TTL_SECONDS = 60 * 60;

export async function uploadAttachment(file: File): Promise<Attachment | null> {
  if (!supabase) return null;
  const path = `${crypto.randomUUID()}-${file.name}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, file);
  if (error) {
    console.error('[attachments] upload failed', error);
    return null;
  }
  return { path, name: file.name };
}

export async function openAttachment(attachment: Attachment): Promise<void> {
  if (!supabase) return;
  const { data, error } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(attachment.path, SIGNED_URL_TTL_SECONDS);
  if (error || !data) {
    console.error('[attachments] signed url failed', error);
    return;
  }
  window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
}

export async function deleteAttachment(attachment: Attachment): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.storage.from(BUCKET).remove([attachment.path]);
  if (error) console.error('[attachments] delete failed', error);
}
