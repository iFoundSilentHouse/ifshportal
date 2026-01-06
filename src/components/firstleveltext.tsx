import React from 'react';

interface FirstLevelTextProps {
  children: React.ReactNode;
  className?: string; // Опционально: для добавления дополнительных стилей
}

const FirstLevelText: React.FC<FirstLevelTextProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`
        px-2 py-[0.625rem] w-full
        sm:px-4 text-xl grid gap-2
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default FirstLevelText;