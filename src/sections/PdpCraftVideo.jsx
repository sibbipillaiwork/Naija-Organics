import React, { useEffect, useRef, useState } from 'react';
import { Film, Pause, Play, Upload, X } from 'lucide-react';

/**
 * Shopify OS 2.0 Section Settings (`sections/product-craft-video.liquid` -> {% schema %})
 * Minimalist MP4 showcase highlighting how the product is crafted in small batches:
 * - Accepts an `.mp4` video input (`video_url` / uploaded file)
 * - Exposes ONLY a clean Play / Pause button in the player
 * - Includes the `hide_controls` checkbox to hide video controls completely
 */
export const PDP_CRAFT_VIDEO_SECTION_SETTINGS = {
  heading: 'Crafted in Small Batches',
  videoUrl: '',
  posterImage: '/images/craft-poured.jpg',
  hideControls: false,
  autoplay: true,
};

export const PDP_CRAFT_VIDEO_LIQUID_SCHEMA = {
  name: 'Craft Process Video (MP4)',
  settings: [
    {
      type: 'text',
      id: 'heading',
      label: 'Section heading',
      default: 'Crafted in Small Batches',
    },
    {
      type: 'video',
      id: 'craft_video',
      label: 'Product craft video (MP4)',
    },
    {
      type: 'url',
      id: 'craft_video_url',
      label: 'Or MP4 video URL',
    },
    {
      type: 'image_picker',
      id: 'poster_image',
      label: 'Poster fallback image',
    },
    {
      type: 'checkbox',
      id: 'hide_controls',
      label: 'Hide video controls',
      default: false,
    },
    {
      type: 'checkbox',
      id: 'autoplay',
      label: 'Autoplay muted loop',
      default: true,
    },
  ],
};

const CRAFT_STILL_FRAMES = [
  {
    src: '/images/craft-harvest.jpg',
    alt: 'Small-batch harvest of fresh organic leaves and raw botanicals',
  },
  {
    src: '/images/craft-infusion.jpg',
    alt: 'Slow apothecary infusion of botanical actives in Karnataka',
  },
  {
    src: '/images/craft-poured.jpg',
    alt: 'Hand-pouring organic botanical wash into recyclable amber glass bottles',
  },
];

/**
 * Block 4b: "Crafted in Small Batches" — Minimalist MP4 Craft Film Section
 * Features strictly ONE control (Play / Pause) when visible, plus full support for hiding
 * all controls (`hideControls: true`) via Shopify Section Settings.
 */
export default function PdpCraftVideo({ sectionSettings }) {
  const settings = { ...PDP_CRAFT_VIDEO_SECTION_SETTINGS, ...sectionSettings };
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(Boolean(settings.autoplay));
  const [fallbackIdx, setFallbackIdx] = useState(0);

  const hasMp4 = Boolean(settings.videoUrl && settings.videoUrl.trim());

  // Sync HTML5 video play state when MP4 source or autoplay option changes
  useEffect(() => {
    const vid = videoRef.current;
    if (!hasMp4 || !vid) return;

    if (settings.autoplay) {
      const promise = vid.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => setIsPlaying(false));
      }
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  }, [hasMp4, settings.videoUrl, settings.autoplay]);

  // Subtle animated botanical preview motion when no MP4 file has been supplied yet
  useEffect(() => {
    if (hasMp4 || !isPlaying) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = setInterval(() => {
      setFallbackIdx((prev) => (prev + 1) % CRAFT_STILL_FRAMES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [hasMp4, isPlaying]);

  const togglePlayPause = () => {
    if (hasMp4 && videoRef.current) {
      if (videoRef.current.paused) {
        const p = videoRef.current.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => setIsPlaying(false));
        }
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  return (
    <section
      className="py-8 sm:py-10 lg:py-11 bg-[#e4ebdb]/35 border-t border-[#eae2da]/80"
      aria-labelledby="craft-video-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        {settings.heading && (
          <h2
            id="craft-video-heading"
            className="font-editorial text-3xl sm:text-4xl text-[#1f2421] text-center"
          >
            {settings.heading}
          </h2>
        )}

        <div className="relative aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#eae2da]/50 border border-[#eae2da] shadow-[0_14px_38px_rgba(31,36,33,0.08)] select-none">
          {hasMp4 ? (
            <video
              ref={videoRef}
              src={settings.videoUrl}
              poster={settings.posterImage || undefined}
              autoPlay={settings.autoplay}
              muted
              loop
              playsInline
              controls={false}
              disablePictureInPicture
              controlsList="nodownload noplaybackrate noremoteplayback"
              onClick={settings.hideControls ? undefined : togglePlayPause}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className={`w-full h-full object-cover ${
                settings.hideControls ? '' : 'cursor-pointer'
              }`}
            />
          ) : (
            <div
              onClick={settings.hideControls ? undefined : togglePlayPause}
              className={`relative w-full h-full ${
                settings.hideControls ? '' : 'cursor-pointer'
              }`}
            >
              {CRAFT_STILL_FRAMES.map((frame, idx) => (
                <img
                  key={frame.src}
                  src={frame.src}
                  alt={frame.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out motion-reduce:transition-none ${
                    idx === fallbackIdx
                      ? `opacity-100 ${isPlaying ? 'scale-[1.04]' : 'scale-100'}`
                      : 'opacity-0 scale-100'
                  }`}
                />
              ))}
            </div>
          )}

          {/* ONLY Play / Pause Button (completely hidden when `hideControls` is enabled) */}
          {!settings.hideControls && (
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Pause craft video' : 'Play craft video'}
              className={`absolute z-10 flex items-center justify-center rounded-full bg-[#fbf9eb]/92 hover:bg-white text-[#4a6d52] border border-[#eae2da] shadow-[0_10px_28px_rgba(31,36,33,0.18)] backdrop-blur-sm transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a6d52] ${
                isPlaying
                  ? 'bottom-3 right-3 w-10 h-10 sm:bottom-4 sm:right-4 sm:w-11 sm:h-11 hover:scale-105'
                  : 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 hover:scale-105'
              }`}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current translate-x-0.5" />
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Interactive Shopify Section Customizer Modal for Craft Video (MP4 input + Hide Controls toggle)
 */
export function CraftVideoSettingsModal({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) {
  if (!isOpen) return null;

  const handleVideoFileUpload = (file) => {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    onUpdateSettings({ videoUrl: objectUrl });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Craft Video Section Settings"
    >
      <div className="fixed inset-0 bg-[#1f2421]/50 backdrop-blur-xs" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-3xl bg-[#fbf9eb] border border-[#eae2da] shadow-2xl p-5 sm:p-6 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#4a6d52] font-semibold">
              Shopify Section Settings
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#1f2421] mt-0.5">
              How It’s Made Video
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close craft video settings"
            className="w-9 h-9 rounded-full bg-white border border-[#eae2da] flex items-center justify-center text-[#1f2421] hover:bg-[#eae2da]/50 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* MP4 Upload Input */}
        <div className="rounded-2xl bg-white border border-[#eae2da] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#1f2421]">
            <Film className="w-4 h-4 text-[#4a6d52]" />
            <span>Upload Craft Video (MP4)</span>
          </div>

          <label className="w-full py-2.5 px-3 rounded-xl bg-[#e4ebdb] hover:bg-[#4a6d52] text-[#4a6d52] hover:text-[#fbf9eb] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>Choose MP4 File</span>
            <input
              type="file"
              accept="video/mp4"
              className="sr-only"
              onChange={(e) => handleVideoFileUpload(e.target.files?.[0])}
            />
          </label>

          <div className="space-y-1.5 pt-1">
            <label
              htmlFor="craft-video-mp4-url"
              className="block text-[11px] font-medium text-[#8d7c68]"
            >
              Or paste direct `.mp4` URL
            </label>
            <input
              id="craft-video-mp4-url"
              type="url"
              value={settings.videoUrl}
              onChange={(e) => onUpdateSettings({ videoUrl: e.target.value })}
              placeholder="https://cdn.shopify.com/.../how-its-made.mp4"
              className="w-full px-3 py-2 rounded-xl bg-[#fbf9eb] border border-[#eae2da] text-xs text-[#1f2421] placeholder:text-[#8d7c68]/70 focus:outline-none focus:border-[#4a6d52]"
            />
          </div>
        </div>

        {/* Section Options */}
        <div className="rounded-2xl bg-white border border-[#eae2da] p-4 space-y-3">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <p className="text-xs font-semibold text-[#1f2421]">Hide video controls</p>
              <p className="text-[11px] text-[#8d7c68]">
                Hides the Play / Pause button for seamless looped playback
              </p>
            </div>
            <input
              type="checkbox"
              checked={Boolean(settings.hideControls)}
              onChange={(e) => onUpdateSettings({ hideControls: e.target.checked })}
              className="w-4 h-4 accent-[#4a6d52] cursor-pointer shrink-0"
            />
          </label>

          <div className="pt-2.5 border-t border-[#eae2da]">
            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <div>
                <p className="text-xs font-semibold text-[#1f2421]">Autoplay muted loop</p>
                <p className="text-[11px] text-[#8d7c68]">
                  Starts playing muted automatically on load
                </p>
              </div>
              <input
                type="checkbox"
                checked={Boolean(settings.autoplay)}
                onChange={(e) => onUpdateSettings({ autoplay: e.target.checked })}
                className="w-4 h-4 accent-[#4a6d52] cursor-pointer shrink-0"
              />
            </label>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs font-semibold transition-colors cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
}
