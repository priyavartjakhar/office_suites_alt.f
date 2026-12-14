import React from 'react';
import './styles/dealsOffers.css';

const DfsuPremiumComponent = () => {
  return (
    <div className="dfsu-container">
      <div className="dfsu-content-wrapper">
        <h1 className="dfsu-title">Early decision. Long-term value.</h1>
        
        <div className="dfsu-features-grid">
          <div className="dfsu-feature-card dfsu-card-1">
            <div className="dfsu-icon-circle">1</div>
            <p className="dfsu-feature-text">Priority suite selection for annual plans</p>
          </div>
          
          <div className="dfsu-feature-card dfsu-card-2">
            <div className="dfsu-icon-circle">2</div>
            <p className="dfsu-feature-text">Zero setup cost or brokerage</p>
          </div>
          
          <div className="dfsu-feature-card dfsu-card-3">
            <div className="dfsu-icon-circle">3</div>
            <p className="dfsu-feature-text">Free brand integration inside the suite</p>
          </div>
          
          <div className="dfsu-feature-card dfsu-card-4">
            <div className="dfsu-icon-circle">4</div>
            <p className="dfsu-feature-text">Access to private meeting room credits every month</p>
          </div>
          
          <div className="dfsu-feature-card dfsu-card-5">
            <div className="dfsu-icon-circle">5</div>
            <p className="dfsu-feature-text">Exclusive discounts for multi-city teams</p>
          </div>
        </div>
        
        <div className="dfsu-decoration dfsu-deco-1"></div>
        <div className="dfsu-decoration dfsu-deco-2"></div>
        <div className="dfsu-decoration dfsu-deco-3"></div>
      </div>
    </div>
  );
};

export default DfsuPremiumComponent;
