import { useEffect, useRef, useState } from 'react';
import { CouponsSection } from './components/CouponsSection';
import { FairyLights } from './components/FairyLights';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LetterSection } from './components/LetterSection';
import { MemoriesSection } from './components/MemoriesSection';
import { MusicSection } from './components/MusicSection';
import { PersonalizeDrawer, type PersonalizeTab } from './components/PersonalizeDrawer';
import { SnowCanvas } from './components/SnowCanvas';
import { DEFAULT_GIFT_CONTENT, STORAGE_KEY, type GiftContent } from './types/gift';

function loadInitialContent(): GiftContent {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_GIFT_CONTENT;
    const parsed = JSON.parse(raw) as Partial<GiftContent>;
    return {
      ...DEFAULT_GIFT_CONTENT,
      ...parsed,
      song: {
        ...DEFAULT_GIFT_CONTENT.song,
        ...(parsed.song ?? {}),
        // Blob URLs do not survive reloads
        audioUrl:
          parsed.song?.audioUrl && !parsed.song.audioUrl.startsWith('blob:')
            ? parsed.song.audioUrl
            : '',
      },
      memories:
        Array.isArray(parsed.memories) && parsed.memories.length > 0
          ? parsed.memories
          : DEFAULT_GIFT_CONTENT.memories,
      letter: {
        ...DEFAULT_GIFT_CONTENT.letter,
        ...(parsed.letter ?? {}),
      },
      coupons:
        Array.isArray(parsed.coupons) && parsed.coupons.length > 0
          ? parsed.coupons
          : DEFAULT_GIFT_CONTENT.coupons,
    };
  } catch {
    return DEFAULT_GIFT_CONTENT;
  }
}

export default function App() {
  const [content, setContent] = useState<GiftContent>(loadInitialContent);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<PersonalizeTab>('song');
  const [audioFileName, setAudioFileName] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Persist changes to localStorage (excluding session blob URLs)
  useEffect(() => {
    try {
      const toSave: GiftContent = {
        ...content,
        song: {
          ...content.song,
          audioUrl: content.song.audioUrl.startsWith('blob:') ? '' : content.song.audioUrl,
        },
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Gracefully ignore storage quota errors
    }
  }, [content]);

  // Cleanup any created object URLs on unmount
  useEffect(() => {
    return () => {
      if (blobUrlRef.current) URL.revokeObjectURL(blobUrlRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  const handleOpenGift = () => {
    const el = document.getElementById('song');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleUploadAudio = (file: File) => {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    blobUrlRef.current = url;
    setAudioFileName(file.name);
    setContent((prev) => ({
      ...prev,
      song: {
        ...prev.song,
        audioUrl: url,
      },
    }));
    showToast(`Loaded "${file.name}"`);
  };

  const handleClearCustomAudio = () => {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
    setAudioFileName(null);
    setContent((prev) => ({
      ...prev,
      song: {
        ...prev.song,
        audioUrl: '',
      },
    }));
    showToast('Switched back to built-in music box melody');
  };

  const handleToggleCoupon = (id: string) => {
    const dateLabel = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
    }).format(new Date());

    setContent((prev) => {
      const target = prev.coupons.find((c) => c.id === id);
      if (target) {
        showToast(
          target.redeemed ? `Restored "${target.title}"` : `Redeemed "${target.title}"`
        );
      }
      return {
        ...prev,
        coupons: prev.coupons.map((coupon) =>
          coupon.id === id
            ? {
                ...coupon,
                redeemed: !coupon.redeemed,
                redeemedAt: !coupon.redeemed ? dateLabel : undefined,
              }
            : coupon
        ),
      };
    });
  };

  const handleResetCoupons = () => {
    setContent((prev) => ({
      ...prev,
      coupons: prev.coupons.map((c) => ({ ...c, redeemed: false, redeemedAt: undefined })),
    }));
    showToast('All coupons reset');
  };

  const handleResetAll = () => {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
    setAudioFileName(null);
    window.localStorage.removeItem(STORAGE_KEY);
    setContent(DEFAULT_GIFT_CONTENT);
    showToast('Restored default gift page');
  };

  const openPersonalize = (tab: PersonalizeTab) => {
    setDrawerTab(tab);
    setDrawerOpen(true);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SnowCanvas />
      <FairyLights />
      <Header onOpenPersonalize={() => openPersonalize('song')} />

      <main>
        <Hero
          title={content.heroTitle}
          subtitle={content.heroSubtitle}
          onOpenGift={handleOpenGift}
        />

        <MusicSection
          song={content.song}
          audioFileName={audioFileName}
          onUploadAudio={handleUploadAudio}
          onOpenSongSettings={() => openPersonalize('song')}
        />

        <MemoriesSection memories={content.memories} />

        <LetterSection letter={content.letter} />

        <CouponsSection coupons={content.coupons} onToggleCoupon={handleToggleCoupon} />
      </main>

      <footer className="relative z-[2] mx-auto max-w-[1000px] px-5 pt-10 pb-16 text-center text-[0.88rem] text-[#d8ccb8]">
        <div className="mx-auto mb-6 h-px max-w-[260px] bg-[#e6c173]/25" />
        <p>{content.footerText}</p>
      </footer>

      <PersonalizeDrawer
        open={drawerOpen}
        initialTab={drawerTab}
        content={content}
        audioFileName={audioFileName}
        onClose={() => setDrawerOpen(false)}
        onChange={setContent}
        onUploadAudio={handleUploadAudio}
        onClearCustomAudio={handleClearCustomAudio}
        onResetCoupons={handleResetCoupons}
        onResetAll={handleResetAll}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#e6c173]/60 bg-[#091711]/95 px-5 py-2.5 text-xs font-medium text-[#fdf6e9] shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-sm whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
