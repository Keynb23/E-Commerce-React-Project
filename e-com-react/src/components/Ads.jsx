
import React from 'react';

function Ads({ imageSrc, altText }) {
  return (
    <div className="ad-item">
      <img src={imageSrc} alt={altText} style={{ width: '100%', borderRadius: '8px' }} />
    </div>
  );
}

export default Ads;