import React, { useState } from 'react';

export const PLACEHOLDER = '/placeholder.svg';

// An image that can never render as the browser's broken-image icon
const SmartImage: React.FC<React.ImgHTMLAttributes<HTMLImageElement>> = ({ src, alt = '', onError, ...rest }) => {
  const [failed, setFailed] = useState<string>();
  const shown = src && src !== failed ? src : PLACEHOLDER;
  return (
    <img
      {...rest}
      src={shown}
      alt={alt}
      loading={rest.loading ?? 'lazy'}
      onError={e => {
        if (shown !== PLACEHOLDER) setFailed(src);
        onError?.(e);
      }}
    />
  );
};

export default SmartImage;
