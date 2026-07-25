import { useRef, useState } from 'react';
import type { Attachment } from '../types';
import { isSupabaseConfigured } from '../lib/supabase';
import { deleteAttachment, openAttachment, uploadAttachment } from '../lib/attachments';

interface Props {
  attachments: Attachment[];
  onChange: (next: Attachment[]) => void;
}

export function AttachmentPicker({ attachments, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  if (!isSupabaseConfigured) {
    return <p className="mt-1.5 text-xs text-stone-400">Attachments need cloud sync set up — unavailable offline.</p>;
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    const attachment = await uploadAttachment(file);
    setUploading(false);
    if (attachment) onChange([...attachments, attachment]);
  }

  async function handleRemove(a: Attachment) {
    onChange(attachments.filter((x) => x.path !== a.path));
    await deleteAttachment(a);
  }

  return (
    <div className="mt-1.5 flex flex-wrap gap-2">
      {attachments.map((a) => (
        <div
          key={a.path}
          className="flex items-center gap-1.5 rounded-full border border-stone-200 bg-white py-1 pl-3 pr-1.5 text-xs text-stone-600"
        >
          <button type="button" onClick={() => openAttachment(a)} className="max-w-[140px] truncate active:opacity-60">
            📎 {a.name}
          </button>
          <button
            type="button"
            onClick={() => handleRemove(a)}
            aria-label={`Remove ${a.name}`}
            className="rounded-full px-1.5 text-stone-400 active:text-stone-600"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="rounded-full border border-dashed border-stone-300 px-3 py-1 text-xs font-medium text-stone-500 active:bg-stone-100 disabled:opacity-50"
      >
        {uploading ? 'Uploading…' : '+ Add file'}
      </button>
      <input ref={inputRef} type="file" accept="image/*,application/pdf" onChange={handleFile} className="hidden" />
    </div>
  );
}
