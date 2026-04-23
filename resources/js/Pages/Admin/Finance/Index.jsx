import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import * as XLSX from 'xlsx';
import TransactionTable from './Partials/TransactionTable';
import TransactionModal from './Partials/TransactionModal';

export default function Index({ transactions }) {
    const [exporting, setExporting] = useState(false);
    const [editingTx, setEditingTx] = useState(null);
    
    // transactions.data because of API Resource collection wrapper
    const transactionData = transactions.data || [];

    const handleExportExcel = () => {
        setExporting(true);
        const dataToExport = transactionData.map(tx => ({
            'Tenant': tx.booking?.tenant_name || tx.user?.name,
            'Billing Period': tx.billing_month,
            'Amount': tx.amount,
            'Status': tx.status,
            'Date': tx.created_at
        }));

        const ws = XLSX.utils.json_to_sheet(dataToExport);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Transactions");
        XLSX.writeFile(wb, `Financial_Ledger_Griyastay_${new Date().toLocaleDateString('en-US')}.xlsx`);
        setExporting(false);
    };

    return (
        <AdminLayout>
            <Head title="Finance Management - Griyastay" />
            
            <div className="py-12 px-6 lg:px-12 bg-[#FDFCFB] min-h-screen">
                <div className="max-w-7xl mx-auto space-y-12">
                    
                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="w-8 h-1 bg-emerald-500 rounded-full"></span>
                                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400">Financial Ledger</p>
                            </div>
                            <h1 className="text-5xl font-black text-[#064E3B] tracking-tight italic font-outfit leading-none">Payment <span className="text-emerald-500 not-italic font-serif">Verification.</span></h1>
                            <p className="text-neutral-400 font-medium max-w-2xl text-sm italic">Manage cash inflows and verify payment proofs instantly through a centralized dashboard.</p>
                        </div>
                        <div className="flex gap-4 w-full md:w-auto">
                            <button 
                                onClick={handleExportExcel}
                                disabled={exporting}
                                className="flex-1 md:flex-none px-8 py-4 bg-white border border-neutral-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-[#064E3B] hover:bg-neutral-50 transition-all shadow-sm flex items-center gap-3 disabled:opacity-50"
                            >
                                {exporting ? (
                                    <>
                                        <div className="w-3 h-3 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                                        Export Ledger (.xlsx)
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Table Component */}
                    <TransactionTable 
                        transactions={transactionData} 
                        onEdit={(tx) => setEditingTx(tx)} 
                    />
                </div>
            </div>

            {/* Modal Component */}
            <TransactionModal 
                tx={editingTx} 
                onClose={() => setEditingTx(null)} 
            />
        </AdminLayout>
    );
}
