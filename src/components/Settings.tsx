import React, { useRef, useEffect } from 'react';
import { useInvoiceStore } from '../store/useInvoiceStore';

export const Settings: React.FC = () => {
  const { businessDetails, setBusinessDetails } = useInvoiceStore();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleClose = () => {
    dialogRef.current?.close();
  };

  // Close when clicking outside
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    
    const handleBackdropClick = (e: MouseEvent) => {
      const rect = dialog.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        dialog.close();
      }
    };
    
    dialog.addEventListener('click', handleBackdropClick);
    return () => dialog.removeEventListener('click', handleBackdropClick);
  }, []);

  return (
    <dialog 
      id="settings-dialog" 
      ref={dialogRef}
      className="bg-surface-container border border-outline-variant rounded-xl shadow-[0_0_40px_rgba(0,0,0,0.5)] p-0 w-full max-w-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm text-on-surface"
    >
      <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
        <h2 className="font-headline-md text-headline-md font-bold">Business Profile Settings</h2>
        <button onClick={handleClose} className="text-on-surface-variant hover:text-error p-1 rounded hover:bg-surface-container-highest transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>
      
      <div className="p-6 flex flex-col gap-6 max-h-[70vh] overflow-y-auto">
        
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Business / Shop Name</label>
            <input 
              className="bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-body-sm p-2 w-full outline-none" 
              value={businessDetails.shopName}
              onChange={(e) => setBusinessDetails({ shopName: e.target.value })}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Owner Name</label>
            <input 
              className="bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-body-sm p-2 w-full outline-none" 
              value={businessDetails.ownerName}
              onChange={(e) => setBusinessDetails({ ownerName: e.target.value })}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Business Address</label>
          <textarea 
            className="bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-body-sm p-2 w-full resize-none outline-none" 
            rows={2}
            value={businessDetails.address}
            onChange={(e) => setBusinessDetails({ address: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Phone Number</label>
            <input 
              className="bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-body-sm p-2 w-full outline-none" 
              value={businessDetails.phone}
              onChange={(e) => setBusinessDetails({ phone: e.target.value })}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Email Address</label>
            <input 
              className="bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-body-sm p-2 w-full outline-none" 
              type="email"
              value={businessDetails.email}
              onChange={(e) => setBusinessDetails({ email: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col gap-2">
            <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">GSTIN</label>
            <input 
              className="bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-body-sm p-2 w-full outline-none font-mono" 
              value={businessDetails.gstNumber}
              onChange={(e) => setBusinessDetails({ gstNumber: e.target.value })}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">State</label>
            <input 
              className="bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-body-sm p-2 w-full outline-none" 
              value={businessDetails.state}
              onChange={(e) => setBusinessDetails({ state: e.target.value })}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">State Code</label>
            <input 
              className="bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-body-sm p-2 w-full outline-none" 
              value={businessDetails.stateCode}
              onChange={(e) => setBusinessDetails({ stateCode: e.target.value })}
            />
          </div>
        </div>
      </div>
      <div className="p-4 border-t border-outline-variant bg-surface-container-low flex justify-end">
        <button 
          onClick={handleClose}
          className="px-6 py-2 bg-primary text-on-primary rounded hover:bg-primary-fixed-dim transition-colors font-label-md text-label-md font-bold"
        >
          Save & Close
        </button>
      </div>
    </dialog>
  );
};
