import React, { useState } from 'react';
import { useInvoiceStore } from '../store/useInvoiceStore';

export const BusinessSetupModal: React.FC = () => {
  const { businessDetails, setBusinessDetails } = useInvoiceStore();
  const [shopName, setShopName] = useState('');
  const [gstNumber, setGstNumber] = useState('');

  const handleSave = () => {
    setBusinessDetails({
      shopName,
      gstNumber,
      isSetupComplete: true,
    });
  };

  if (businessDetails.isSetupComplete) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-surface-container border border-outline-variant rounded-xl shadow-[0_0_40px_rgba(0,0,0,0.5)] p-8 w-full max-w-lg text-on-surface">
        <h2 className="font-headline-lg text-headline-lg font-bold mb-2">Welcome to Billing Metro</h2>
        <p className="text-on-surface-variant font-body-sm mb-6">Let's set up your business profile. You can change these details later in settings.</p>
        
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Business / Shop Name *</label>
            <input 
              className="bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-body-sm p-3 w-full outline-none" 
              placeholder="e.g. Metro Tech Solutions"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              autoFocus
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">GSTIN (Optional for now)</label>
            <input 
              className="bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-body-sm p-3 w-full outline-none font-mono" 
              placeholder="29XXXXX0000X1Z5"
              value={gstNumber}
              onChange={(e) => setGstNumber(e.target.value)}
            />
          </div>
          
          <button 
            onClick={handleSave}
            disabled={!shopName}
            className="mt-4 w-full py-3 bg-primary text-on-primary rounded hover:bg-primary-fixed-dim transition-colors font-label-md text-label-md font-bold disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(173,198,255,0.2)]"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};
