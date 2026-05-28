import * as XLSX from 'xlsx';
import type { StoreState } from '../store/useInvoiceStore';

export const exportToExcel = (state: StoreState) => {
  const { businessDetails, clientDetails, invoiceDetails, items, subTotal, totalGst, grandTotal } = state;

  const validItems = items.filter(item => item.description || item.total > 0);

  // Prepare data for Excel
  const excelData = [
    ['Business Details', '', 'Invoice Details'],
    [`Name: ${businessDetails.shopName}`, '', `Invoice No: ${invoiceDetails.invoiceNumber}`],
    [`GSTIN: ${businessDetails.gstNumber}`, '', `Date: ${invoiceDetails.invoiceDate}`],
    [`Address: ${businessDetails.address}`, '', `Time: ${invoiceDetails.invoiceTime}`],
    [],
    ['Client Details'],
    [`Name: ${clientDetails.name}`],
    [`GSTIN: ${clientDetails.gstNumber}`],
    [`Phone: ${clientDetails.phone}`],
    [`Address: ${clientDetails.address}`],
    [],
    ['#', 'Item Description', 'HSN/SAC', 'Qty', 'Rate', 'GST %', 'Total'],
    ...validItems.map((item, index) => [
      index + 1,
      item.description,
      item.hsn,
      item.qty,
      item.rate,
      item.gstPercent,
      item.total
    ]),
    [],
    ['', '', '', '', '', 'Subtotal', subTotal],
    ['', '', '', '', '', 'Total GST', totalGst],
    ['', '', '', '', '', 'Grand Total', grandTotal]
  ];

  const ws = XLSX.utils.aoa_to_sheet(excelData);

  // Formatting (basic)
  ws['!cols'] = [
    { wch: 5 }, // #
    { wch: 40 }, // Desc
    { wch: 15 }, // HSN
    { wch: 10 }, // Qty
    { wch: 15 }, // Rate
    { wch: 10 }, // GST
    { wch: 15 }  // Total
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Invoice');
  
  XLSX.writeFile(wb, `${invoiceDetails.invoiceNumber}.xlsx`);
};
