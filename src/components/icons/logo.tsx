import type React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <div className={`font-headline text-2xl font-bold text-primary ${className}`}>
      Utility Passport
    </div>
  );
};
