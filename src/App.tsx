import { useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { InvoiceEditor } from './components/InvoiceEditor';
import { Settings } from './components/Settings';
import { BusinessSetupModal } from './components/BusinessSetupModal';
import { useInvoiceStore } from './store/useInvoiceStore';
import { exportToPDF } from './utils/exportPdf';
import { exportToExcel } from './utils/exportExcel';

function App() {
  useEffect(() => {
    const handleUndo = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'z' && !e.shiftKey) {
        useInvoiceStore.temporal.getState().undo();
      }
      if (e.ctrlKey && e.shiftKey && e.key === 'Z') {
        useInvoiceStore.temporal.getState().redo();
      }
    };

    window.addEventListener('keydown', handleUndo);

    const handleExportPdf = () => exportToPDF(useInvoiceStore.getState());
    const handleExportExcel = () => exportToExcel(useInvoiceStore.getState());

    window.addEventListener('export-pdf', handleExportPdf);
    window.addEventListener('export-excel', handleExportExcel);

    return () => {
      window.removeEventListener('keydown', handleUndo);
      window.removeEventListener('export-pdf', handleExportPdf);
      window.removeEventListener('export-excel', handleExportExcel);
    };
  }, []);

  return (
    <>
      <BusinessSetupModal />
      <Header />
      <InvoiceEditor />
      <Footer />
      <Settings />
    </>
  );
}

export default App;
