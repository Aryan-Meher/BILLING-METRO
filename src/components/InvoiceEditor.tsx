import React from 'react';
import { useInvoiceStore } from '../store/useInvoiceStore';
import { InvoiceTable } from './InvoiceTable';

export const InvoiceEditor: React.FC = () => {
  const { businessDetails, clientDetails, setClientDetails } = useInvoiceStore();

  return (
    <section className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-none bg-surface-container-low border-b border-outline-variant px-gutter py-6">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-6 flex justify-between items-start">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">{businessDetails.shopName || 'Business Name'}</h2>
            <button className="text-primary hover:text-primary-fixed-dim text-sm flex items-center gap-1 font-label-md transition-colors" onClick={() => (document.getElementById('settings-dialog') as HTMLDialogElement)?.showModal()}>
              <span className="material-symbols-outlined text-[16px]">edit</span> Edit Business Info
            </button>
          </div>
          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-1 w-1/2 pr-4">
              <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-1">Billed To</p>
              <input 
                className="bg-transparent border-none text-on-surface font-body-md font-medium p-0 focus:ring-1 focus:ring-primary focus:bg-surface-container-highest transition-colors rounded outline-none placeholder:text-outline w-full max-w-sm" 
                placeholder="Client Name"
                value={clientDetails.name}
                onChange={(e) => setClientDetails({ name: e.target.value })}
              />
              <input 
                className="bg-transparent border-none text-on-surface-variant font-body-sm p-0 focus:ring-1 focus:ring-primary focus:bg-surface-container-highest transition-colors rounded outline-none placeholder:text-outline w-full max-w-sm" 
                placeholder="Phone Number"
                value={clientDetails.phone}
                onChange={(e) => setClientDetails({ phone: e.target.value })}
              />
              <input 
                className="bg-transparent border-none text-on-surface-variant font-body-sm p-0 focus:ring-1 focus:ring-primary focus:bg-surface-container-highest transition-colors rounded outline-none placeholder:text-outline w-full max-w-sm" 
                placeholder="Email Address"
                value={clientDetails.email}
                onChange={(e) => setClientDetails({ email: e.target.value })}
              />
              <textarea 
                className="bg-transparent border-none text-on-surface-variant font-body-sm p-0 focus:ring-1 focus:ring-primary focus:bg-surface-container-highest transition-colors rounded outline-none placeholder:text-outline w-full max-w-sm resize-none" 
                placeholder="Billing Address"
                rows={2}
                value={clientDetails.address}
                onChange={(e) => setClientDetails({ address: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-1 text-right">
              <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-1">Tax Information</p>
              <div className="flex flex-col items-end gap-1">
                <div className="flex gap-2 items-center">
                  <span className="font-label-md text-on-surface-variant">GSTIN:</span>
                  <input 
                    className="bg-transparent border-none text-on-surface font-body-sm font-mono p-0 focus:ring-1 focus:ring-primary focus:bg-surface-container-highest transition-colors rounded outline-none placeholder:text-outline w-32 text-right" 
                    placeholder="29XXXXX0000X1Z5"
                    value={clientDetails.gstNumber}
                    onChange={(e) => setClientDetails({ gstNumber: e.target.value })}
                  />
                </div>
                <div className="flex gap-2 items-center">
                  <span className="font-label-md text-on-surface-variant">State:</span>
                  <input 
                    className="bg-transparent border-none text-on-surface font-body-sm p-0 focus:ring-1 focus:ring-primary focus:bg-surface-container-highest transition-colors rounded outline-none placeholder:text-outline w-32 text-right" 
                    placeholder="Karnataka"
                    value={clientDetails.state}
                    onChange={(e) => setClientDetails({ state: e.target.value })}
                  />
                </div>
                <div className="flex gap-2 items-center">
                  <span className="font-label-md text-on-surface-variant">State Code:</span>
                  <input 
                    className="bg-transparent border-none text-on-surface font-body-sm p-0 focus:ring-1 focus:ring-primary focus:bg-surface-container-highest transition-colors rounded outline-none placeholder:text-outline w-12 text-right" 
                    placeholder="29"
                    value={clientDetails.stateCode}
                    onChange={(e) => setClientDetails({ stateCode: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Spreadsheet Component */}
      <InvoiceTable />

    </section>
  );
};
