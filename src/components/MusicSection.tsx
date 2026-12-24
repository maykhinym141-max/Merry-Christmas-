import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Upload, Volume2, VolumeX } from 'lucide-react';
import type { SongData } from '../types/gift';
import { MUSIC_BOX_DURATION, WinterMusicBox } from '../utils/musicBox';

interface MusicSectionProps {
  song: SongData;
  onUploadAudio: (file: File) => void;
  onOpenSongSettings: () => void;
  audioFileName: string | null;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function MusicSection({
  song,
  onUploadAudio,
  onOpenSongSettings,
  audioFileName,
}: MusicSectionProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicBoxRef = useRef<WinterMusicBox | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const hasCustomAudio = Boolean(song.audioUrl.trim());
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(MUSIC_BOX_DURATION);
  const [audioError, setAudioError] = useState<string | null>(null);

  // Create/dispose built-in winter music box
  useEffect(() => {
    const box = new WinterMusicBox();
    musicBoxRef.current = box;
    return () => {
      box.dispose();
      musicBoxRef.current = null;
    };
  }, []);

  // Reset playback state when audio source changes
  useEffect(() => {
    setAudioError(null);
    setIsPlaying(false);
    setCurrentTime(0);
    musicBoxRef.current?.pause();
    musicBoxRef.current?.seek(0);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    if (!hasCustomAudio) {
      setDuration(MUSIC_BOX_DURATION);
    }
  }, [song.audioUrl, hasCustomAudio]);

  // Progress loop for built-in music box
  useEffect(() => {
    if (!isPlaying || hasCustomAudio) return;
    const id = window.setInterval(() => {
      if (musicBoxRef.current) {
        setCurrentTime(musicBoxRef.current.getCurrentTime());
      }
    }, 200);
    return () => window.clearInterval(id);
  }, [isPlaying, hasCustomAudio]);

  const togglePlay = async () => {
    setAudioError(null);
    if (hasCustomAudio && audioRef.current) {
      try {
        if (isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
        } else {
          await audioRef.current.play();
          setIsPlaying(true);
        }
      } catch {
        setAudioError('Could not play that audio link. Try uploading an MP3 file instead.');
        setIsPlaying(false);
      }
      return;
    }

    const box = musicBoxRef.current;
    if (!box) return;
    if (isPlaying) {
      box.pause();
      setIsPlaying(false);
    } else {
      await box.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (audioRef.current) {
      audioRef.current.muted = next;
    }
    musicBoxRef.current?.setMuted(next);
  };

  const handleSeek = (value: number) => {
    setCurrentTime(value);
    if (hasCustomAudio && audioRef.current) {
      audioRef.current.currentTime = value;
    } else {
      musicBoxRef.current?.seek(value);
    }
  };

  return (
    <section
      id="song"
      className="relative z-[2] mx-auto max-w-[1000px] px-5 py-20 sm:py-24 text-center scroll-mt-16"
    >
      <h2 className="font-display text-[2rem] sm:text-[2.4rem] font-semibold text-[#e6c173] mb-2">
        Our Song
      </h2>
      <p className="text-[0.96rem] text-[#d8ccb8] mb-10">
        {hasCustomAudio
          ? 'Playing our Christmas song'
          : 'Press play for soft winter chimes, or add your own MP3'}
      </p>

      <div className="mx-auto max-w-[520px] rounded-3xl border border-[#e6c173]/40 bg-[#163327]/85 px-6 py-8 sm:px-8 sm:py-9 shadow-[0_14px_38px_rgba(0,0,0,0.36)] backdrop-blur-sm">
        {/* Spinning Vinyl + Tonearm */}
        <div className="relative mx-auto mb-6 flex h-[112px] w-[112px] items-center justify-center">
          <div
            className={`vinyl-disc h-[104px] w-[104px] rounded-full border-[3px] border-[#e6c173] shadow-[0_0_22px_rgba(230,193,115,0.28)] flex items-center justify-center ${
              isPlaying ? 'vinyl-spin' : ''
            }`}
          >
            <div className="h-3 w-3 rounded-full bg-[#0e241b] ring-2 ring-[#fdf6e9]/70" />
          </div>
          {/* Minimalist tonearm accent */}
          <div
            aria-hidden="true"
            className={`absolute -right-2 top-2 h-14 w-1 origin-top rounded-full bg-[#e6c173]/85 transition-transform duration-300 ${
              isPlaying ? 'rotate-[22deg]' : 'rotate-[6deg]'
            }`}
          >
            <div className="absolute -top-1 -left-1 h-3 w-3 rounded-full bg-[#e6c173]" />
            <div className="absolute -bottom-1 -left-0.5 h-2.5 w-2 rounded-sm bg-[#fdf6e9]" />
          </div>
        </div>

        <h3 className="font-display text-2xl font-semibold text-[#e6c173]">{song.title}</h3>
        <p className="mt-1 text-sm text-[#d8ccb8]">
          {song.artist}
          {!hasCustomAudio && (
            <>
              <span aria-hidden="true" className="mx-2 text-[#e6c173]/60">
                ·
              </span>
              <span>Music box preview</span>
            </>
          )}
          {hasCustomAudio && audioFileName && (
            <>
              <span aria-hidden="true" className="mx-2 text-[#e6c173]/60">
                ·
              </span>
              <span className="truncate max-w-[200px] inline-block align-bottom">
                {audioFileName}
              </span>
            </>
          )}
        </p>

        {/* Hidden real audio element when custom audio URL/file is set */}
        {hasCustomAudio && (
          <audio
            ref={audioRef}
            src={song.audioUrl}
            preload="metadata"
            muted={isMuted}
            onLoadedMetadata={(e) => {
              const dur = e.currentTarget.duration;
              if (Number.isFinite(dur) && dur > 0) setDuration(dur);
            }}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onEnded={() => setIsPlaying(false)}
            onError={() => {
              setAudioError('Could not load this audio source. Upload an MP3 or check the URL.');
              setIsPlaying(false);
            }}
          />
        )}

        {/* Controls */}
        <div className="mt-6 flex items-center gap-3.5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause song' : 'Play song'}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#e6c173] bg-gradient-to-br from-[#7a1c28] to-[#9e2a39] text-[#fdf6e9] shadow-[0_0_16px_rgba(230,193,115,0.28)] hover:brightness-110 transition-all cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-5 w-5 fill-current" />
            ) : (
              <Play className="h-5 w-5 fill-current ml-0.5" />
            )}
          </button>

          <div className="flex flex-1 flex-col gap-1.5">
            <input
              type="range"
              aria-label="Seek audio position"
              min={0}
              max={duration || 1}
              step={0.1}
              value={Math.min(currentTime, duration || 1)}
              onChange={(e) => handleSeek(Number(e.target.value))}
              className="gold-range w-full cursor-pointer"
            />
            <div className="flex justify-between text-xs text-[#d8ccb8]/85 tabular-nums">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e6c173]/35 bg-[#0e241b]/65 text-[#fdf6e9] hover:border-[#e6c173] transition-colors cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="h-4.5 w-4.5 text-[#d8ccb8]" />
            ) : (
              <Volume2 className="h-4.5 w-4.5 text-[#e6c173]" />
            )}
          </button>
        </div>

        {audioError && (
          <p role="alert" className="mt-3 text-xs text-[#ffb4b4]">
            {audioError}
          </p>
        )}

        {/* Quiet swap-track action row */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#e6c173]/18 pt-4 text-xs text-[#d8ccb8]">
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onUploadAudio(file);
              e.currentTarget.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 text-[#e6c173] hover:text-[#f0d79c] hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap min-h-[36px]"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>{hasCustomAudio ? 'Replace MP3 file' : 'Upload your MP3'}</span>
          </button>
          <span aria-hidden="true" className="text-[#e6c173]/35">
            ·
          </span>
          <button
            type="button"
            onClick={onOpenSongSettings}
            className="inline-flex items-center gap-1.5 text-[#d8ccb8] hover:text-[#fdf6e9] hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap min-h-[36px]"
          >
            <Music className="h-3.5 w-3.5" />
            <span>Edit song details</span>
          </button>
        </div>
      </div>
    </section>
  );
}
