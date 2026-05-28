import React from 'react';
import { useInvoiceStore } from '../store/useInvoiceStore';

export const Header: React.FC = () => {
  const { invoiceDetails, setInvoiceDetails } = useInvoiceStore();

  return (
    <header className="flex-none h-16 border-b border-outline-variant bg-surface flex items-center justify-between px-gutter">
      <div className="flex items-center gap-4">
        <h1 className="font-headline-sm text-headline-sm font-black text-on-surface">Billing Metro</h1>
        <div className="h-4 w-px bg-outline-variant"></div>
        <div className="flex items-center gap-2">
          <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Invoice</span>
          <input 
            aria-label="Invoice Number" 
            className="bg-transparent border-none text-on-surface font-body-md p-0 focus:ring-0 w-32 focus:bg-surface-container-high transition-colors rounded px-2 outline-none" 
            type="text" 
            value={invoiceDetails.invoiceNumber}
            onChange={(e) => setInvoiceDetails({ invoiceNumber: e.target.value })}
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button 
          className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded text-on-surface hover:bg-surface-container-highest transition-colors font-label-md text-label-md"
          onClick={() => {
            // Autosave happens automatically, but we can add a visual feedback here
            alert('Draft saved to Local Storage!');
          }}
        >
          <span className="material-symbols-outlined text-[18px]">save</span>
          Save Draft
        </button>
        <button 
          className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded hover:bg-primary-fixed-dim transition-colors font-label-md text-label-md shadow-[0_0_15px_rgba(173,198,255,0.2)] hover:shadow-[0_0_20px_rgba(173,198,255,0.3)]"
          onClick={() => {
            // Trigger PDF Export
            window.dispatchEvent(new CustomEvent('export-pdf'));
          }}
        >
          <span className="material-symbols-outlined text-[18px]">download</span>
          Export PDF
        </button>
        <button 
          className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded text-on-surface hover:bg-surface-container-highest transition-colors font-label-md text-label-md"
          onClick={() => {
            // Trigger Excel Export
            window.dispatchEvent(new CustomEvent('export-excel'));
          }}
        >
          <span className="material-symbols-outlined text-[18px]">table_chart</span>
          Excel
        </button>
      </div>
    </header>
  );
};
