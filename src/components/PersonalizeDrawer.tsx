import { useEffect, useState } from 'react';
import { Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import type { GiftContent, MemoryPhoto } from '../types/gift';

export type PersonalizeTab = 'song' | 'memories' | 'letter';

interface PersonalizeDrawerProps {
  open: boolean;
  initialTab: PersonalizeTab;
  content: GiftContent;
  audioFileName: string | null;
  onClose: () => void;
  onChange: (next: GiftContent) => void;
  onUploadAudio: (file: File) => void;
  onClearCustomAudio: () => void;
  onResetCoupons: () => void;
  onResetAll: () => void;
}

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const maxSide = 900;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          const ratio = Math.min(maxSide / width, maxSide / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function PersonalizeDrawer({
  open,
  initialTab,
  content,
  audioFileName,
  onClose,
  onChange,
  onUploadAudio,
  onClearCustomAudio,
  onResetCoupons,
  onResetAll,
}: PersonalizeDrawerProps) {
  const [tab, setTab] = useState<PersonalizeTab>(initialTab);
  const [photoError, setPhotoError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setPhotoError(null);
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const updateMemory = (id: string, patch: Partial<MemoryPhoto>) => {
    onChange({
      ...content,
      memories: content.memories.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    });
  };

  const handlePhotoUpload = async (id: string, file: File) => {
    setPhotoError(null);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      updateMemory(id, { src: dataUrl });
    } catch {
      setPhotoError('Could not load that image. Please try a JPG or PNG photo.');
    }
  };

  const addMemory = () => {
    const rotations = [-2, 1.8, -1.2, 2.2, -1.8];
    const next: MemoryPhoto = {
      id: `mem-${Date.now()}`,
      src: '/src/assets/images/memory_winter_walk_1798105115187.jpg',
      caption: 'New Memory',
      date: 'Winter 2026',
      note: 'Write a little note about this moment.',
      rotation: rotations[content.memories.length % rotations.length],
    };
    onChange({ ...content, memories: [...content.memories, next] });
  };

  const removeMemory = (id: string) => {
    if (content.memories.length <= 1) return;
    onChange({
      ...content,
      memories: content.memories.filter((m) => m.id !== id),
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Personalize your Christmas gift"
      className="fixed inset-0 z-50 flex justify-end bg-[#091711]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[460px] flex-col border-l border-[#e6c173]/30 bg-[#0e241b] text-[#fdf6e9] shadow-[-16px_0_48px_rgba(0,0,0,0.48)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e6c173]/20 px-6 py-4">
          <h2 className="font-display text-xl font-semibold text-[#e6c173]">
            Personalize Gift
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close personalization panel"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6c173]/30 text-[#d8ccb8] hover:border-[#e6c173] hover:text-[#fdf6e9] transition-colors cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Segmented tabs */}
        <div className="border-b border-[#e6c173]/15 px-6 py-3">
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#091711]/60 p-1">
            {([
              { key: 'song', label: 'Song' },
              { key: 'memories', label: 'Memories' },
              { key: 'letter', label: 'Letter' },
            ] as const).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`rounded-lg py-2 text-xs font-medium transition-colors cursor-pointer ${
                  tab === item.key
                    ? 'bg-[#7a1c28] text-[#fdf6e9] shadow-sm'
                    : 'text-[#d8ccb8] hover:text-[#fdf6e9]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable body */}
        <div className="drawer-scroll flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {tab === 'song' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#e6c173] mb-1.5">
                  Song Title
                </label>
                <input
                  type="text"
                  value={content.song.title}
                  onChange={(e) =>
                    onChange({
                      ...content,
                      song: { ...content.song, title: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-[#e6c173]/30 bg-[#163327]/75 px-3.5 py-2.5 text-sm text-[#fdf6e9] placeholder-[#d8ccb8]/50 focus:border-[#e6c173] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#e6c173] mb-1.5">
                  Artist
                </label>
                <input
                  type="text"
                  value={content.song.artist}
                  onChange={(e) =>
                    onChange({
                      ...content,
                      song: { ...content.song, artist: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-[#e6c173]/30 bg-[#163327]/75 px-3.5 py-2.5 text-sm text-[#fdf6e9] placeholder-[#d8ccb8]/50 focus:border-[#e6c173] focus:outline-none"
                />
              </div>

              <div className="pt-2 border-t border-[#e6c173]/15">
                <label className="block text-xs font-medium text-[#e6c173] mb-2">
                  Upload MP3 or Audio File
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#e6c173]/50 bg-[#163327]/55 px-4 py-4 text-sm text-[#fdf6e9] hover:bg-[#163327] transition-colors">
                  <Upload className="h-4 w-4 text-[#e6c173]" />
                  <span>{audioFileName ? `Selected: ${audioFileName}` : 'Choose audio file'}</span>
                  <input
                    type="file"
                    accept="audio/*"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) onUploadAudio(file);
                      e.currentTarget.value = '';
                    }}
                  />
                </label>
                <p className="mt-1.5 text-[11px] text-[#d8ccb8]/75">
                  Uploaded MP3 files play immediately in this browser session.
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#e6c173] mb-1.5">
                  Or Direct Audio URL
                </label>
                <input
                  type="url"
                  placeholder="https://example.com/mistletoe.mp3"
                  value={content.song.audioUrl.startsWith('blob:') ? '' : content.song.audioUrl}
                  onChange={(e) =>
                    onChange({
                      ...content,
                      song: { ...content.song, audioUrl: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-[#e6c173]/30 bg-[#163327]/75 px-3.5 py-2.5 text-sm text-[#fdf6e9] placeholder-[#d8ccb8]/45 focus:border-[#e6c173] focus:outline-none"
                />
              </div>

              {content.song.audioUrl && (
                <button
                  type="button"
                  onClick={onClearCustomAudio}
                  className="text-xs text-[#e6c173] hover:underline underline-offset-4 cursor-pointer"
                >
                  Use built-in music box melody instead
                </button>
              )}
            </div>
          )}

          {tab === 'memories' && (
            <div className="space-y-5">
              {photoError && (
                <p role="alert" className="text-xs text-[#ffb4b4]">
                  {photoError}
                </p>
              )}

              {content.memories.map((memory, idx) => (
                <div
                  key={memory.id}
                  className="space-y-3 border-b border-[#e6c173]/18 pb-5 last:border-b-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-semibold text-[#e6c173]">
                      Memory {idx + 1}
                    </span>
                    {content.memories.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeMemory(memory.id)}
                        className="inline-flex items-center gap-1 text-xs text-[#d8ccb8] hover:text-[#ffb4b4] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={memory.src}
                      alt={memory.caption}
                      className="h-16 w-20 rounded object-cover bg-[#163327] shrink-0"
                    />
                    <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#e6c173]/35 bg-[#163327]/75 px-3 py-2 text-xs text-[#fdf6e9] hover:border-[#e6c173] transition-colors">
                      <Upload className="h-3.5 w-3.5 text-[#e6c173]" />
                      <span>Upload photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handlePhotoUpload(memory.id, file);
                          e.currentTarget.value = '';
                        }}
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] text-[#d8ccb8] mb-1">Caption</label>
                      <input
                        type="text"
                        value={memory.caption}
                        onChange={(e) => updateMemory(memory.id, { caption: e.target.value })}
                        className="w-full rounded-lg border border-[#e6c173]/25 bg-[#163327]/75 px-3 py-2 text-xs text-[#fdf6e9] focus:border-[#e6c173] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#d8ccb8] mb-1">Date / Label</label>
                      <input
                        type="text"
                        value={memory.date}
                        onChange={(e) => updateMemory(memory.id, { date: e.target.value })}
                        className="w-full rounded-lg border border-[#e6c173]/25 bg-[#163327]/75 px-3 py-2 text-xs text-[#fdf6e9] focus:border-[#e6c173] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-[#d8ccb8] mb-1">
                      Note (shown in lightbox)
                    </label>
                    <input
                      type="text"
                      value={memory.note}
                      onChange={(e) => updateMemory(memory.id, { note: e.target.value })}
                      className="w-full rounded-lg border border-[#e6c173]/25 bg-[#163327]/75 px-3 py-2 text-xs text-[#fdf6e9] focus:border-[#e6c173] focus:outline-none"
                    />
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addMemory}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#e6c173]/50 py-3 text-xs font-medium text-[#e6c173] hover:bg-[#163327]/70 transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add another memory</span>
              </button>
            </div>
          )}

          {tab === 'letter' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#e6c173] mb-1.5">
                  Hero Greeting
                </label>
                <input
                  type="text"
                  value={content.heroTitle}
                  onChange={(e) => onChange({ ...content, heroTitle: e.target.value })}
                  className="w-full rounded-lg border border-[#e6c173]/30 bg-[#163327]/75 px-3.5 py-2.5 text-sm text-[#fdf6e9] focus:border-[#e6c173] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#e6c173] mb-1.5">
                  Hero Subtitle
                </label>
                <textarea
                  rows={2}
                  value={content.heroSubtitle}
                  onChange={(e) => onChange({ ...content, heroSubtitle: e.target.value })}
                  className="w-full rounded-lg border border-[#e6c173]/30 bg-[#163327]/75 px-3.5 py-2.5 text-sm text-[#fdf6e9] focus:border-[#e6c173] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 border-t border-[#e6c173]/15">
                <label className="block text-xs font-medium text-[#e6c173] mb-1.5">
                  Letter Salutation
                </label>
                <input
                  type="text"
                  value={content.letter.salutation}
                  onChange={(e) =>
                    onChange({
                      ...content,
                      letter: { ...content.letter, salutation: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-[#e6c173]/30 bg-[#163327]/75 px-3.5 py-2.5 text-sm text-[#fdf6e9] focus:border-[#e6c173] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#e6c173] mb-1.5">
                  Letter Message
                </label>
                <textarea
                  rows={6}
                  value={content.letter.paragraphs.join('\n\n')}
                  onChange={(e) =>
                    onChange({
                      ...content,
                      letter: {
                        ...content.letter,
                        paragraphs: e.target.value
                          .split(/\n{2,}/)
                          .map((p) => p.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  className="w-full rounded-lg border border-[#e6c173]/30 bg-[#163327]/75 px-3.5 py-2.5 text-sm leading-relaxed text-[#fdf6e9] focus:border-[#e6c173] focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-[#d8ccb8]/70">
                  Leave a blank line between paragraphs.
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#e6c173] mb-1.5">
                  Signature
                </label>
                <input
                  type="text"
                  value={content.letter.signature}
                  onChange={(e) =>
                    onChange({
                      ...content,
                      letter: { ...content.letter, signature: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-[#e6c173]/30 bg-[#163327]/75 px-3.5 py-2.5 text-sm text-[#fdf6e9] focus:border-[#e6c173] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#e6c173] mb-1.5">
                  Footer Line
                </label>
                <input
                  type="text"
                  value={content.footerText}
                  onChange={(e) => onChange({ ...content, footerText: e.target.value })}
                  className="w-full rounded-lg border border-[#e6c173]/30 bg-[#163327]/75 px-3.5 py-2.5 text-sm text-[#fdf6e9] focus:border-[#e6c173] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e6c173]/20 px-6 py-4 bg-[#091711]/55">
          <div className="flex items-center gap-4 text-xs">
            <button
              type="button"
              onClick={onResetCoupons}
              className="text-[#d8ccb8] hover:text-[#fdf6e9] cursor-pointer"
            >
              Reset coupons
            </button>
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1 text-[#d8ccb8] hover:text-[#ffb4b4] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset all</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#e6c173] bg-[#7a1c28] px-5 py-2 text-xs font-medium text-[#fdf6e9] hover:bg-[#9e2a39] transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
