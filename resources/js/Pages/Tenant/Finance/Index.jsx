import MainLayout from '@/Layouts/MainLayout';
import { Head, usePage } from '@inertiajs/react';

export default function Index({ transactions = [] }) {
    const { auth } = usePage().props;
    
    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <MainLayout>
            <Head title="Finance & Billing - Griyastay" />
            <div className="pt-32 pb-24 px-6 lg:px-20 bg-[#FDFCFB] min-h-screen">
                <div className="max-w-5xl mx-auto">
                    <div className="mb-16">
                        <span className="text-emerald-600 font-bold tracking-[0.4em] text-[10px] uppercase mb-4 block italic">Financial Status</span>
                        <h1 className="text-5xl lg:text-7xl font-black text-[#2D241E] leading-none font-serif italic tracking-tighter">Billing & <br/><span className="text-emerald-600 not-italic">Verification.</span></h1>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-12 mb-16">
                        <div className="lg:col-span-1 space-y-8">
                            <div className="bg-[#064E3B] rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full blur-3xl"></div>
                                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 relative z-10">Monthly Charge</p>
                                <p className="text-3xl font-black italic relative z-10">{transactions[0]?.status === 'paid' ? 'Fully Paid' : formatPrice(transactions[0]?.amount || 0)}</p>
                                
                                {transactions[0]?.status !== 'paid' && (
                                    <button className="mt-8 w-full py-4 bg-white text-[#064E3B] rounded-xl font-black text-[9px] uppercase tracking-widest transition-all shadow-xl hover:scale-105">Make Payment</button>
                                )}
                            </div>

                            <div className="bg-white rounded-[2.5rem] p-10 border border-[#F5F2F0] shadow-xl">
                                <p className="text-[10px] font-black text-[#8C837D] uppercase tracking-widest mb-6 block">Payment Details</p>
                                <div className="flex items-center gap-4 py-4">
                                    <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 font-black italic text-xs">BCA</div>
                                    <div className="text-[10px] font-bold text-[#2D241E]">883-049-2332 <br/> <span className="opacity-40 uppercase tracking-widest">Griyastay Admin</span></div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-2 space-y-8">
                            <div className="flex items-center justify-between px-4">
                                <h3 className="text-xl font-black text-[#2D241E] italic font-serif">Verification History</h3>
                                <div className="h-1 flex-1 mx-8 bg-neutral-100 rounded-full"></div>
                            </div>

                            <div className="space-y-6">
                                {transactions && transactions.map((tx) => (
                                    <div key={tx.id} className="bg-white rounded-[2rem] p-8 border border-[#F5F2F0] shadow-sm flex flex-col sm:flex-row justify-between items-center gap-6 group hover:border-emerald-100 transition-all">
                                        <div className="flex items-center gap-6">
                                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${tx.status === 'paid' ? 'bg-emerald-50 text-emerald-600' : tx.status === 'rejected' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'}`}>
                                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-black text-[#2D241E] italic uppercase tracking-tight">{tx.billing_month}</h4>
                                                <p className="text-[9px] font-black text-[#8C837D] uppercase tracking-widest mt-1">Status: <span className={tx.status === 'paid' ? 'text-emerald-600' : tx.status === 'rejected' ? 'text-red-500' : 'text-orange-500'}>{tx.status === 'paid' ? 'PAID' : tx.status.toUpperCase()}</span></p>
                                                {tx.rejection_note && (
                                                    <div className={`mt-4 p-4 rounded-2xl text-[10px] font-bold italic border ${tx.status === 'paid' ? 'bg-cyan-50 text-cyan-700 border-cyan-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                                                        <span className="opacity-50 not-italic uppercase tracking-widest block mb-1">Admin Note:</span>
                                                        "{tx.rejection_note}"
                                                    </div>
                                                 )}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xl font-black text-[#2D241E] tracking-tighter">{formatPrice(tx.amount)}</p>
                                        </div>
                                    </div>
                                ))}

                                {(!transactions || transactions.length === 0) && (
                                    <div className="py-20 text-center bg-neutral-50 rounded-[2.5rem] border-2 border-dashed border-neutral-100">
                                        <p className="text-[10px] font-black text-neutral-300 uppercase tracking-widest">No transaction history recorded.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
