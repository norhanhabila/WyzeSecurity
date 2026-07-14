import React from 'react';

const WyzeSenseLeakSensor: React.FC<React.SVGProps<SVGSVGElement>> = ({ ...props }) => {
  return (
    <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
          <circle cx="50" cy="50" r="25" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="50" cy="50" r="18" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 2" />
          <path d="M46 52 C46 50 50 45 50 45 C50 45 54 50 54 52 C54 54.2 52.2 56 50 56 C47.8 56 46 54.2 46 52 Z" fill="#0066CC" />
        </svg>
  );
};

export default WyzeSenseLeakSensor;
