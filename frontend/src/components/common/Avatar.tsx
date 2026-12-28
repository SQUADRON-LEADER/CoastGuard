import React, { useState } from 'react';

interface Props { src?: string; name?: string; className?: string }

// Initials when there is no photo. Never a stock stranger's face.
const Avatar: React.FC<Props> = ({ src, name = '', className = 'h-10 w-10' }) => {
  const [failed, setFailed] = useState<string>();
  const initials = name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() ?? '').join('') || '?';

  if (src && src !== failed) {
    return <img src={src} alt={name} className={`${className} shrink-0 rounded-full object-cover`} onError={() => setFailed(src)} />;
  }
  return (
    <span role="img" aria-label={name || 'User'} className={`${className} inline-flex shrink-0 items-center justify-center rounded-full bg-ocean-700 text-xs font-semibold text-white`}>
      {initials}
    </span>
  );
};

export default Avatar;
