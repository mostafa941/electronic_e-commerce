import React from 'react';
import './skeleton.css';

const SkeletonCard = () => {
  return (
    <div className="skeleton_card">
      <div className="skeleton skeleton_image"></div>
      <div className="skeleton skeleton_text"></div>
      <div className="skeleton skeleton_text short"></div>
      <div className="skeleton skeleton_price"></div>
      <div className="skeleton skeleton_button"></div>
    </div>
  );
};

export default SkeletonCard;
