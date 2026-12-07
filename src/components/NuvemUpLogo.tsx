import React from 'react';

interface NuvemUpLogoProps {
  className?: string;
}

export const NuvemUpLogo: React.FC<NuvemUpLogoProps> = ({ className = 'h-8 w-auto' }) => {
  return (
    <img
      src="/assets/images/logo-nuvemup.png"
      alt="NuvemUP"
      width={602}
      height={130}
      decoding="async"
      className={`object-contain select-none ${className}`}
    />
  );
};

