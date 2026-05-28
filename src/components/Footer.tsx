import React from 'react';
import { useInvoiceStore } from '../store/useInvoiceStore';

export const Footer: React.FC = () => {
  const { subTotal, totalGst, grandTotal, businessDetails, setBusinessDetails } = useInvoiceStore();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <footer className="flex-none bg-surface-container-low border-t border-outline-variant z-20">
      <div className="max-w-[1440px] mx-auto w-full px-gutter py-4 flex justify-between items-end">
        <div className="flex flex-col gap-2 w-1/3">
          <label className="font-label-md text-label-md text-on-surface-variant">Notes / Terms</label>
          <textarea 
            className="bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-body-sm p-2 resize-none w-full placeholder:text-outline outline-none" 
            placeholder="Enter terms of service or notes for the client..." 
            rows={2}
            value={businessDetails.defaultNotes}
            onChange={(e) => setBusinessDetails({ defaultNotes: e.target.value })}
          ></textarea>
        </div>
        <div className="w-80 flex flex-col gap-2">
          <div className="flex justify-between items-center text-on-surface-variant font-body-sm px-2">
            <span>Subtotal</span>
            <span className="tabular-nums">{formatCurrency(subTotal)}</span>
          </div>
          <div className="flex justify-between items-center text-on-surface-variant font-body-sm px-2">
            <span>Total GST</span>
            <span className="tabular-nums">{formatCurrency(totalGst)}</span>
          </div>
          <div className="h-px w-full bg-outline-variant my-1"></div>
          <div className="flex justify-between items-center text-on-surface font-headline-sm text-headline-sm px-2">
            <span>Grand Total</span>
            <span className="tabular-nums font-bold">{formatCurrency(grandTotal)}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
