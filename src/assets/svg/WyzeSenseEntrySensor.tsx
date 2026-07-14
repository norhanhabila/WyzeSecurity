import React from 'react';

const WyzeSenseEntrySensor: React.FC<React.SVGProps<SVGSVGElement> & { color?: string | null }> = ({ color = 'white', ...props }) => {
  const bodyColor = color === 'white' ? '#FFFFFF' : color === 'grey' ? '#949497' : '#1C1C1E';

  return (
    <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="25" y="25" width="26" height="50" rx="4" fill={bodyColor} stroke="#E2E8F0" strokeWidth="2" />
      <rect x="33" y="32" width="10" height="6" rx="1" fill="#0066CC" />
      <rect x="57" y="35" width="12" height="30" rx="3" fill={bodyColor} stroke="#E2E8F0" strokeWidth="2" />
    </svg>
  );
};

export default WyzeSenseEntrySensor;
