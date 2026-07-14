import React from 'react';

export interface SVGProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  strokeWidth?: number;
}
