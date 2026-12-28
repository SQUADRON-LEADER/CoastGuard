import React, { useState } from 'react';

// Decorative only: reduced-motion and data-saver visitors get the still frame
const wantsStill = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

const BackgroundVideo: React.FC<{ opacity: number }> = ({ opacity }) => {
  const [still, setStill] = useState(wantsStill);
  const className = 'pointer-events-none fixed inset-0 z-0 h-full w-full object-cover';

  return still ? (
    <img src="/bg-poster.jpg" alt="" aria-hidden="true" className={className} style={{ opacity }} />
  ) : (
    <video src="/bg.mp4" poster="/bg-poster.jpg" autoPlay loop muted playsInline aria-hidden="true"
      className={className} style={{ opacity }} onError={() => setStill(true)} />
  );
};

export default BackgroundVideo;
