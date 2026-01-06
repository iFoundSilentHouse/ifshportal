import React from 'react';

interface HorrorLinkProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  blue?: boolean;
  newtab?: boolean;
}

const HorrorLink: React.FC<HorrorLinkProps> = ({
  children,
  href = '#',
  className = '',
  blue = false,
  newtab = false,
  ...props
}) => {
  return (
    <a
      href={href}
      className={`
        group relative
        transition-transform duration-300 ease-out 
        ${blue ? 'text-blue-500 underline' : ''}
        ${className}
      `}
      target={`${newtab ? '_blank' : ''}`}
      rel={`${newtab ? 'noopener noreferrer' : ''}`}
      {...props}
    >
      {children}

      {/* Жуткая тень при наведении */}
      <span
        className="
          pointer-events-none
          absolute inset-0 -z-10
          group-hover:animate-horror-shadow
        "
        aria-hidden="true"
      />
    </a>
  );
};

export default HorrorLink;