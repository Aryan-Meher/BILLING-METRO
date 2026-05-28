export interface InvoiceItem {
  id: string;
  description: string;
  hsn: string;
  qty: number;
  rate: number;
  gstPercent: number;
  total: number;
}

export interface BusinessDetails {
  shopName: string;
  ownerName: string;
  address: string;
  phone: string;
  email: string;
  gstNumber: string;
  state: string;
  stateCode: string;
  transportDetails: string;
  defaultNotes: string;
  termsAndConditions: string;
  logoDataUrl?: string;
  isSetupComplete: boolean;
}

export interface ClientDetails {
  name: string;
  phone: string;
  email: string;
  address: string;
  gstNumber: string;
  state: string;
  stateCode: string;
}

export interface ShippingDetails {
  name: string;
  address: string;
  gstNumber: string;
  stateCode: string;
}

export interface InvoiceDetails {
  invoiceNumber: string;
  invoiceDate: string;
  invoiceTime: string;
  billType: string;
  transportDetails: string;
  ewayBillDetails: string;
  agentName: string;
}
