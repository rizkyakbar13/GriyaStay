import MainLayout from '@/Layouts/MainLayout';
import { Head } from '@inertiajs/react';
import TransactionTable from './Partials/TransactionTable';

export default function Index({ transactions }) {
    // transactions.data because of API Resource collection wrapper
    const transactionData = transactions.data || [];

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <MainLayout>
            <Head title="Billing & Finance - Griyastay" />
            
            <div className="py-24 px-6 lg:px-12 bg-[#FDFCFB] min-h-screen">
                <div className="max-w-7xl mx-auto space-y-16">
                    
                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-[2px] bg-emerald-500"></div>
                                <h3 className="text-[#064E3B] font-black uppercase tracking-[0.4em] text-[10px]">Financials</h3>
                            </div>
                            <h1 className="text-6xl font-black text-[#064E3B] tracking-tighter italic font-outfit leading-none">Billing <br /> <span className="text-emerald-500 not-italic font-serif">Statement.</span></h1>
                            <p className="text-neutral-500 text-lg leading-relaxed font-medium max-w-xl">Monitor your payment history, download receipts, and manage your monthly unit dues.</p>
                        </div>
                        
                        <div className="bg-[#064E3B] p-10 rounded-[3rem] text-white shadow-2xl shadow-emerald-950/20 relative overflow-hidden group min-w-[320px]">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400 rounded-full blur-3xl -mr-16 -mt-16 opacity-20 group-hover:opacity-40 transition-opacity"></div>
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 mb-4">Total Dues Outstanding</p>
                            <h2 className="text-4xl font-black font-outfit tracking-tighter leading-none mb-2">
                                {formatPrice(
                                    transactionData.filter(tx => tx.status !== 'paid').reduce((acc, tx) => acc + parseFloat(tx.amount), 0)
                                )}
                            </h2>
                            <p className="text-emerald-200/50 text-[10px] font-black uppercase tracking-widest italic">Updated Real-time</p>
                        </div>
                    </div>

                    {/* Table Component */}
                    <TransactionTable transactions={transactionData} />

                    {/* Help Section */}
                    <div className="bg-neutral-50 rounded-[3rem] p-12 border border-neutral-100 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="space-y-2 text-center md:text-left">
                            <h4 className="text-xl font-black text-[#064E3B] uppercase tracking-tighter">Need Payment Assistance?</h4>
                            <p className="text-neutral-400 text-sm font-medium">Contact our billing department if you encounter issues with your statement.</p>
                        </div>
                        <a href="/tenant/helpdesk" className="px-10 py-5 bg-white border-2 border-neutral-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-[#064E3B] hover:border-emerald-500 transition-all shadow-sm">Open Support Ticket</a>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
