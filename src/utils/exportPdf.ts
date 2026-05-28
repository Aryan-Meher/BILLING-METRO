import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { StoreState } from '../store/useInvoiceStore';

export const exportToPDF = (state: StoreState) => {
  const doc = new jsPDF();
  const { businessDetails, clientDetails, invoiceDetails, items, subTotal, totalGst, grandTotal } = state;

  // Set white theme settings
  doc.setTextColor(30, 30, 30);
  
  // Header: Business Name
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(businessDetails.shopName || 'TAX INVOICE', 14, 22);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  if (businessDetails.address) doc.text(businessDetails.address, 14, 30);
  if (businessDetails.phone) doc.text(`Phone: ${businessDetails.phone}`, 14, 35);
  if (businessDetails.email) doc.text(`Email: ${businessDetails.email}`, 14, 40);
  if (businessDetails.gstNumber) doc.text(`GSTIN: ${businessDetails.gstNumber}`, 14, 45);

  // Invoice Details right aligned
  doc.setTextColor(30, 30, 30);
  doc.setFont('helvetica', 'bold');
  doc.text('INVOICE', 160, 22);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Invoice No: ${invoiceDetails.invoiceNumber}`, 140, 30);
  doc.text(`Date: ${invoiceDetails.invoiceDate}`, 140, 35);

  // Billed To
  doc.setDrawColor(200, 200, 200);
  doc.line(14, 50, 196, 50); // Line separator

  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Billed To:', 14, 60);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(clientDetails.name || 'N/A', 14, 65);
  if (clientDetails.address) doc.text(clientDetails.address, 14, 70);
  if (clientDetails.phone) doc.text(`Phone: ${clientDetails.phone}`, 14, 75);
  if (clientDetails.gstNumber) doc.text(`GSTIN: ${clientDetails.gstNumber}`, 14, 80);

  // Table
  const tableData = items
    .filter(item => item.description || item.total > 0)
    .map((item, index) => [
      index + 1,
      item.description,
      item.hsn,
      item.qty,
      Number(item.rate || 0).toFixed(2),
      `${item.gstPercent}%`,
      Number(item.total || 0).toFixed(2)
    ]);

  autoTable(doc, {
    startY: 90,
    head: [['#', 'Item Description', 'HSN/SAC', 'Qty', 'Rate', 'GST %', 'Total']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: 'bold' },
    columnStyles: {
      0: { cellWidth: 10 },
      3: { halign: 'right' },
      4: { halign: 'right' },
      5: { halign: 'right' },
      6: { halign: 'right' }
    },
    styles: { fontSize: 9 }
  });

  // Totals
  const finalY = (doc as any).lastAutoTable.finalY + 10;
  
  doc.setFontSize(10);
  doc.text(`Subtotal:`, 140, finalY);
  doc.text(subTotal.toFixed(2), 196, finalY, { align: 'right' });
  
  doc.text(`Total GST:`, 140, finalY + 7);
  doc.text(totalGst.toFixed(2), 196, finalY + 7, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(`Grand Total:`, 140, finalY + 15);
  doc.text(`INR ${grandTotal.toFixed(2)}`, 196, finalY + 15, { align: 'right' });

  // Notes
  if (businessDetails.defaultNotes) {
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('Notes / Terms:', 14, finalY);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    const splitNotes = doc.splitTextToSize(businessDetails.defaultNotes, 100);
    doc.text(splitNotes, 14, finalY + 5);
  }

  // Signature
  doc.setFontSize(10);
  doc.text(`For ${businessDetails.shopName || 'Business'}`, 196, finalY + 35, { align: 'right' });
  doc.text('Authorized Signatory', 196, finalY + 55, { align: 'right' });

  doc.save(`${invoiceDetails.invoiceNumber}.pdf`);
};
