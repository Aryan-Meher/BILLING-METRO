import React, { useEffect, useRef } from 'react';
import { useInvoiceStore } from '../store/useInvoiceStore';

export const InvoiceTable: React.FC = () => {
  const { items, addItem, updateItem, removeItem, clearItem } = useInvoiceStore();
  const tableRef = useRef<HTMLDivElement>(null);

  // Keyboard navigation for spreadsheet feel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Allow ctrl+z handling at the app level
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          const currentInput = e.target as HTMLInputElement;
          const cellIndex = Array.from(currentInput.parentElement?.parentElement?.children || []).indexOf(currentInput.parentElement as Element);
          const row = currentInput.closest('.group');
          if (!row) return;
          
          let targetRow = e.key === 'ArrowDown' ? row.nextElementSibling : row.previousElementSibling;
          if (targetRow && targetRow.children[cellIndex]) {
            const nextInput = targetRow.children[cellIndex].querySelector('input, select') as HTMLElement;
            if (nextInput) {
              e.preventDefault();
              nextInput.focus();
              if (nextInput instanceof HTMLInputElement) {
                 nextInput.select();
              }
            }
          }
        }
      }
    };

    const tableEl = tableRef.current;
    if (tableEl) {
      tableEl.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      if (tableEl) {
        tableEl.removeEventListener('keydown', handleKeyDown);
      }
    };
  }, []);

  return (
    <div className="flex-1 overflow-auto bg-surface relative">
      <div className="w-full min-w-[1000px] h-full flex flex-col border-b border-outline-variant" ref={tableRef}>
        
        {/* Table Header */}
        <div className="flex-none grid grid-cols-[48px_minmax(300px,1fr)_120px_100px_150px_100px_150px_48px] border-b border-outline-variant bg-surface-container-low text-on-surface-variant font-label-md text-label-md uppercase tracking-wider sticky top-0 z-10">
          <div className="p-3 border-r border-outline-variant flex items-center justify-center">#</div>
          <div className="p-3 border-r border-outline-variant flex items-center">Item Description</div>
          <div className="p-3 border-r border-outline-variant flex items-center">HSN/SAC</div>
          <div className="p-3 border-r border-outline-variant flex items-center justify-end">Qty</div>
          <div className="p-3 border-r border-outline-variant flex items-center justify-end">Rate (₹)</div>
          <div className="p-3 border-r border-outline-variant flex items-center justify-end">GST %</div>
          <div className="p-3 border-r border-outline-variant flex items-center justify-end">Total (₹)</div>
          <div className="p-3 flex items-center justify-center"></div>
        </div>

        {/* Table Body (Editable Grid) */}
        <div className="flex-1 overflow-y-auto" id="invoice-grid">
          {items.map((item, index) => (
            <div key={item.id} className="group grid grid-cols-[48px_minmax(300px,1fr)_120px_100px_150px_100px_150px_48px] border-b border-outline-variant/50 hover:bg-surface-variant transition-colors duration-200 focus-within:bg-surface-variant">
              <div className="p-0 border-r border-outline-variant/50 flex items-center justify-center text-on-surface-variant font-body-sm">{index + 1}</div>
              <div className="p-0 border-r border-outline-variant/50">
                <input 
                  className="w-full h-full bg-transparent border-none focus:ring-1 focus:ring-primary focus:bg-surface-container-highest text-on-surface font-body-sm px-3 py-2 outline-none placeholder:text-outline" 
                  type="text" 
                  placeholder={index === items.length - 1 ? "Type to add new item..." : ""}
                  value={item.description}
                  onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                  onFocus={() => {
                    // Auto add new row if last row is focused
                    if (index === items.length - 1 && item.description === '') {
                      addItem();
                    }
                  }}
                />
              </div>
              <div className="p-0 border-r border-outline-variant/50">
                <input 
                  className="w-full h-full bg-transparent border-none focus:ring-1 focus:ring-primary focus:bg-surface-container-highest text-on-surface font-body-sm px-3 py-2 outline-none font-mono" 
                  type="text" 
                  value={item.hsn}
                  onChange={(e) => updateItem(item.id, 'hsn', e.target.value)}
                />
              </div>
              <div className="p-0 border-r border-outline-variant/50">
                <input 
                  className="w-full h-full bg-transparent border-none focus:ring-1 focus:ring-primary focus:bg-surface-container-highest text-on-surface font-body-sm px-3 py-2 outline-none text-right tabular-nums" 
                  type="number" 
                  value={item.qty || ''}
                  onChange={(e) => updateItem(item.id, 'qty', e.target.value)}
                />
              </div>
              <div className="p-0 border-r border-outline-variant/50">
                <input 
                  className="w-full h-full bg-transparent border-none focus:ring-1 focus:ring-primary focus:bg-surface-container-highest text-on-surface font-body-sm px-3 py-2 outline-none text-right tabular-nums" 
                  type="number" 
                  value={item.rate || ''}
                  onChange={(e) => updateItem(item.id, 'rate', e.target.value)}
                />
              </div>
              <div className="p-0 border-r border-outline-variant/50">
                <select 
                  className="w-full h-full bg-transparent border-none focus:ring-1 focus:ring-primary focus:bg-surface-container-highest text-on-surface font-body-sm px-3 py-2 outline-none text-right cursor-pointer appearance-none"
                  value={item.gstPercent}
                  onChange={(e) => updateItem(item.id, 'gstPercent', parseFloat(e.target.value))}
                >
                  <option className="bg-surface text-on-surface" value="18">18%</option>
                  <option className="bg-surface text-on-surface" value="12">12%</option>
                  <option className="bg-surface text-on-surface" value="5">5%</option>
                  <option className="bg-surface text-on-surface" value="0">0%</option>
                </select>
              </div>
              <div className="p-3 border-r border-outline-variant/50 text-right text-on-surface font-body-sm tabular-nums flex items-center justify-end bg-surface-container-lowest/30">
                {item.total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="p-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                {index < items.length - 1 ? (
                  <button 
                    className="text-on-surface-variant hover:text-error p-1 rounded hover:bg-surface-container-highest transition-colors" 
                    title="Delete Row"
                    onClick={() => removeItem(item.id)}
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                ) : (
                  <button 
                    className="text-on-surface-variant hover:text-error p-1 rounded hover:bg-surface-container-highest transition-colors" 
                    title="Clear Row"
                    onClick={() => clearItem(item.id)}
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Add Action */}
        <div className="p-2 border-b border-outline-variant bg-surface-container-lowest">
          <button 
            className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md px-2 py-1 rounded hover:bg-primary-container/10"
            onClick={addItem}
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add Row
          </button>
        </div>

      </div>
    </div>
  );
};
