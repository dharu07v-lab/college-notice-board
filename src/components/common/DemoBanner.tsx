import React from 'react';
import { InfoIcon } from './Icons';

export const DemoBanner: React.FC = () => (
  <div className="demo-banner" role="note">
    <InfoIcon size={16} className="demo-banner-icon" />
    <span>
      <strong>Frontend Demonstration:</strong> Displaying temporary sample data in local browser
      memory. Authentication and cloud storage are not connected yet.
    </span>
  </div>
);
