import React, { useState } from 'react';
import { FileText, VideoOff } from 'lucide-react';
import SmartImage from './SmartImage';
import { mediaKind } from '../../lib/mediaKind';

interface Props {
  src?: string;
  type?: string;
  alt: string;
  className?: string;
  /** Small list previews show a video's first frame without controls */
  thumbnail?: boolean;
}

const Notice: React.FC<{ icon: typeof FileText; text: string; className?: string; small?: boolean }> = ({ icon: Icon, text, className, small }) => (
  <div role="img" aria-label={text} className={`flex flex-col items-center justify-center gap-1 bg-ocean-50 text-ocean-700 ${className ?? ''}`}>
    <Icon className="h-5 w-5" aria-hidden="true" />
    <span className={small ? 'sr-only' : 'text-xs'}>{text}</span>
  </div>
);

// Report evidence can be a photo, a video or a document. Only photos belong in an <img>.
const ReportMedia: React.FC<Props> = ({ src, type, alt, className, thumbnail }) => {
  const [broken, setBroken] = useState<string>();
  const kind = mediaKind(src, type);

  if (kind === 'document') return <Notice icon={FileText} text="Document" small={thumbnail} className={className} />;
  if (kind === 'video') {
    if (broken === src) return <Notice icon={VideoOff} text="Video unavailable" small={thumbnail} className={className} />;
    return (
      <video src={src} className={className} controls={!thumbnail} muted playsInline preload="metadata"
        aria-label={alt} onError={() => setBroken(src)} />
    );
  }
  return <SmartImage src={src} alt={alt} className={className} />;
};

export default ReportMedia;
