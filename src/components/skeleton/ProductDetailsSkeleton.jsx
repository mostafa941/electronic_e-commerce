import React from 'react';
import './skeleton.css';

const ProductDetailsSkeleton = () => {
  return (
    <div className="product_details_page container">
      <div className="skeleton_details_container">
        {/* Image Skeleton */}
        <div className="skeleton skeleton_main_image"></div>

        {/* Content Skeleton */}
        <div className="skeleton_details_content">
          <div className="skeleton skeleton_text short" style={{ height: '15px' }}></div>
          <div className="skeleton skeleton_title_large"></div>
          
          <div className="skeleton skeleton_text short" style={{ height: '20px', marginTop: '10px' }}></div>
          <div className="skeleton skeleton_price" style={{ width: '120px', marginTop: '10px' }}></div>
          
          <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="skeleton skeleton_desc_line"></div>
            <div className="skeleton skeleton_desc_line"></div>
            <div className="skeleton skeleton_desc_line"></div>
            <div className="skeleton skeleton_desc_line short"></div>
          </div>

          <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
            <div className="skeleton skeleton_badge"></div>
            <div className="skeleton skeleton_badge"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsSkeleton;
