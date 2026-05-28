import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { temporal } from 'zundo';
import { v4 as uuidv4 } from 'uuid';
import type { BusinessDetails, ClientDetails, InvoiceDetails, InvoiceItem, ShippingDetails } from '../types';

export interface StoreState {
  businessDetails: BusinessDetails;
  clientDetails: ClientDetails;
  shippingDetails: ShippingDetails;
  invoiceDetails: InvoiceDetails;
  items: InvoiceItem[];
  
  // Calculations
  subTotal: number;
  totalGst: number;
  grandTotal: number;
  
  // Actions
  setBusinessDetails: (details: Partial<BusinessDetails>) => void;
  setClientDetails: (details: Partial<ClientDetails>) => void;
  setShippingDetails: (details: Partial<ShippingDetails>) => void;
  setInvoiceDetails: (details: Partial<InvoiceDetails>) => void;
  
  addItem: () => void;
  updateItem: (id: string, field: keyof InvoiceItem, value: string | number) => void;
  removeItem: (id: string) => void;
  duplicateItem: (id: string) => void;
  clearItem: (id: string) => void;
  
  calculateTotals: () => void;
  resetInvoice: () => void;
}

const initialBusinessDetails: BusinessDetails = {
  shopName: '',
  ownerName: '',
  address: '',
  phone: '',
  email: '',
  gstNumber: '',
  state: '',
  stateCode: '',
  transportDetails: '',
  defaultNotes: 'Terms & Conditions:\n1. Goods once sold will not be taken back.\n2. Interest @ 18% p.a. will be charged if payment is delayed.',
  termsAndConditions: '',
  logoDataUrl: '',
  isSetupComplete: false,
};

const initialClientDetails: ClientDetails = {
  name: '',
  phone: '',
  email: '',
  address: '',
  gstNumber: '',
  state: '',
  stateCode: '',
};

const initialShippingDetails: ShippingDetails = {
  name: '',
  address: '',
  gstNumber: '',
  stateCode: '',
};

const generateInvoiceNumber = () => {
  const date = new Date();
  const year = date.getFullYear();
  const num = Math.floor(Math.random() * 9000) + 1000;
  return `#INV-${year}-${num}`;
};

const initialInvoiceDetails: InvoiceDetails = {
  invoiceNumber: generateInvoiceNumber(),
  invoiceDate: new Date().toISOString().split('T')[0],
  invoiceTime: new Date().toTimeString().split(' ')[0].substring(0, 5),
  billType: 'Tax Invoice',
  transportDetails: '',
  ewayBillDetails: '',
  agentName: '',
};

const createEmptyItem = (): InvoiceItem => ({
  id: uuidv4(),
  description: '',
  hsn: '',
  qty: 0,
  rate: 0,
  gstPercent: 0,
  total: 0,
});

export const useInvoiceStore = create<StoreState>()(
  persist(
    temporal(
      (set, get) => ({
        businessDetails: initialBusinessDetails,
        clientDetails: initialClientDetails,
        shippingDetails: initialShippingDetails,
        invoiceDetails: initialInvoiceDetails,
        items: [createEmptyItem(), createEmptyItem(), createEmptyItem()], // Start with 3 empty items

        subTotal: 0,
        totalGst: 0,
        grandTotal: 0,

        setBusinessDetails: (details) => set((state) => ({ businessDetails: { ...state.businessDetails, ...details } })),
        setClientDetails: (details) => set((state) => ({ clientDetails: { ...state.clientDetails, ...details } })),
        setShippingDetails: (details) => set((state) => ({ shippingDetails: { ...state.shippingDetails, ...details } })),
        setInvoiceDetails: (details) => set((state) => ({ invoiceDetails: { ...state.invoiceDetails, ...details } })),

        addItem: () => {
          set((state) => ({ items: [...state.items, createEmptyItem()] }));
        },
        
        updateItem: (id, field, value) => {
          set((state) => {
            const items = state.items.map((item) => {
              if (item.id === id) {
                const updatedItem = { ...item, [field]: value };
                // Auto calculate line total
                const qty = typeof updatedItem.qty === 'number' ? updatedItem.qty : parseFloat(updatedItem.qty) || 0;
                const rate = typeof updatedItem.rate === 'number' ? updatedItem.rate : parseFloat(updatedItem.rate) || 0;
                updatedItem.total = qty * rate;
                return updatedItem;
              }
              return item;
            });
            return { items };
          });
          get().calculateTotals();
        },

        removeItem: (id) => {
          set((state) => ({ items: state.items.filter((item) => item.id !== id) }));
          get().calculateTotals();
        },

        duplicateItem: (id) => {
          set((state) => {
            const itemIndex = state.items.findIndex((item) => item.id === id);
            if (itemIndex > -1) {
              const itemToDuplicate = state.items[itemIndex];
              const newItem = { ...itemToDuplicate, id: uuidv4() };
              const newItems = [...state.items];
              newItems.splice(itemIndex + 1, 0, newItem);
              return { items: newItems };
            }
            return state;
          });
          get().calculateTotals();
        },

        clearItem: (id) => {
          set((state) => {
            const items = state.items.map((item) => {
              if (item.id === id) {
                return { ...createEmptyItem(), id }; // keep same id to avoid re-rendering issues
              }
              return item;
            });
            return { items };
          });
          get().calculateTotals();
        },

        calculateTotals: () => {
          set((state) => {
            let subTotal = 0;
            let totalGst = 0;

            state.items.forEach((item) => {
              subTotal += item.total;
              totalGst += (item.total * (typeof item.gstPercent === 'number' ? item.gstPercent : parseFloat(item.gstPercent) || 0)) / 100;
            });

            return {
              subTotal,
              totalGst,
              grandTotal: subTotal + totalGst,
            };
          });
        },
        
        resetInvoice: () => {
          set(() => ({
             clientDetails: initialClientDetails,
             shippingDetails: initialShippingDetails,
             invoiceDetails: {
               ...initialInvoiceDetails,
               invoiceNumber: generateInvoiceNumber(),
               invoiceDate: new Date().toISOString().split('T')[0],
               invoiceTime: new Date().toTimeString().split(' ')[0].substring(0, 5),
             },
             items: [createEmptyItem(), createEmptyItem(), createEmptyItem()],
             subTotal: 0,
             totalGst: 0,
             grandTotal: 0,
          }));
        }
      }),
      {
        partialize: (state) => {
           // We don't want to undo/redo business details setup usually, but for invoice editor it's fine.
           // To be safe we only track the invoice state for undo/redo
           const { businessDetails: _b, ...rest } = state;
           return rest;
        },
      }
    ),
    {
      name: 'billing-metro-storage',
      partialize: (state) => ({
        businessDetails: state.businessDetails,
        clientDetails: state.clientDetails,
        shippingDetails: state.shippingDetails,
        invoiceDetails: state.invoiceDetails,
        items: state.items,
        subTotal: state.subTotal,
        totalGst: state.totalGst,
        grandTotal: state.grandTotal,
      }), // Save everything to local storage
    }
  )
);
