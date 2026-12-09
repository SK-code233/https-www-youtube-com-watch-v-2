import React, { useId } from 'react';

/**
 * Cinematic, responsive video feature for the Jerryko Travel & Tour homepage.
 * Pass a bundled/local `src` and a `poster` image.
 */
export default function VideoFeature({
  src,
  poster = 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=2000&q=85',
  eyebrow = 'A FEELING, IN MOTION',
  title = 'Some places stay with you.',
}) {
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      className="bg-[#153b2e] px-6 py-20 text-[#f4f0e8] sm:px-10 sm:py-28 lg:px-[9vw]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 text-[9px] font-bold tracking-[0.22em] text-[#5fd5cb]">
              {eyebrow}
            </p>
            <h2
              id={titleId}
              className="max-w-2xl font-display text-4xl leading-[1.02] tracking-[-0.05em] sm:text-6xl"
            >
              {title}
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-[#d0ddd5]">
            A little look at the moments waiting beyond the itinerary.
          </p>
        </div>

        <div className="relative aspect-video overflow-hidden bg-black shadow-[0_24px_80px_rgba(0,0,0,0.24)]">
          <video
            className="h-full w-full object-cover"
            controls
            playsInline
            preload="none"
            poster={poster}
            aria-label="Travel film from Jerryko Travel and Tour"
          >
            <source src={src} type="video/mp4" />
            Your browser does not support embedded video. Please try another browser.
          </video>
          <span className="pointer-events-none absolute left-4 top-4 bg-[#f4f0e8] px-3 py-2 text-[8px] font-bold tracking-[0.15em] text-[#153b2e] sm:left-6 sm:top-6">
            PRESS PLAY, GO SOMEWHERE
          </span>
        </div>
      </div>
    </section>
  );
}
