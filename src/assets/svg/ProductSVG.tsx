import React from 'react';
import WyzeCamV4 from './WyzeCamV4';
import WyzeCamPanV3 from './WyzeCamPanV3';
import WyzeCamFloodlightV2 from './WyzeCamFloodlightV2';
import WyzeDuoCamDoorbell from './WyzeDuoCamDoorbell';
import WyzeBatteryCamPro from './WyzeBatteryCamPro';
import WyzeSenseMotionSensor from './WyzeSenseMotionSensor';
import WyzeSenseEntrySensor from './WyzeSenseEntrySensor';
import WyzeMicroSDCard256gb from './WyzeMicroSDCard256gb';
import WyzeSenseLeakSensor from './WyzeSenseLeakSensor';
import WyzeDefaultIcon from './WyzeDefaultIcon';

export interface ProductSVGProps extends Omit<React.SVGProps<SVGSVGElement>, 'color'> {
  id: string;
  color?: string | null;
}

export const ProductSVG: React.FC<ProductSVGProps> = ({ id, color, ...props }) => {
  const finalColor = color ?? 'white';
  switch (id) {
    case 'wyze-cam-v4':
      return <WyzeCamV4 color={finalColor} {...props} />;
    case 'wyze-cam-pan-v3':
      return <WyzeCamPanV3 color={finalColor} {...props} />;
    case 'wyze-cam-floodlight-v2':
      return <WyzeCamFloodlightV2 color={finalColor} {...props} />;
    case 'wyze-duo-cam-doorbell':
      return <WyzeDuoCamDoorbell color={finalColor} {...props} />;
    case 'wyze-battery-cam-pro':
      return <WyzeBatteryCamPro color={finalColor} {...props} />;
    case 'wyze-sense-motion-sensor':
      return <WyzeSenseMotionSensor {...props} />;
    case 'wyze-sense-entry-sensor':
      return <WyzeSenseEntrySensor {...props} />;
    case 'wyze-microsd-card-256gb':
      return <WyzeMicroSDCard256gb {...props} />;
    case 'wyze-sense-leak-sensor':
      return <WyzeSenseLeakSensor {...props} />;
    default:
      return <WyzeDefaultIcon {...props} />;
  }
};

export default ProductSVG;
