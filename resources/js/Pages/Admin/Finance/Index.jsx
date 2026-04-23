import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import * as XLSX from 'xlsx';

export default function Index({ transactions }) {
    const [exporting, setExporting] = useState(false);
    const { data, setData, post, processing } = useForm({
        note: '',
        amount: '',
        billing_month: '',
        status: ''
    });
    
    const [editingTx, setEditingTx] = useState(null);


    const handleApprove = (tx) => {
        if (confirm('Confirm this payment as PAID?')) {
            router.post(route('admin.finance.approve', tx.id), {}, {
                onSuccess: () => {
                    const message = `Hello ${tx.user.name}, your payment for ${tx.billing_month} has been APPROVED. Your unit is now active.`;
                    console.log('Sending notification to:', tx.user.phone, 'Message:', message);
                }
            });
        }
    };

    const handleEditClick = (tx) => {
        setEditingTx(tx);
        setData({
            amount: tx.amount,
            billing_month: tx.billing_month,
            status: tx.status,
            note: tx.rejection_note || ''
        });
    };

    const submitEdit = (e) => {
        e.preventDefault();
        // We'll use a new route for editing
        router.post(route('admin.finance.update', editingTx.id), {
            ...data
        }, {
            onSuccess: () => setEditingTx(null)
        });
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const handleExportExcel = () => {
        setExporting(true);
        const dataToExport = transactions.map(tx => ({
            'Tenant': tx.booking?.tenant_name || tx.user?.name,
            'Billing Period': tx.billing_month,
            'Amount': tx.amount,
            'Status': tx.status,
            'Date': new Date(tx.created_at).toLocaleDateString('id-ID')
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

                    {/* Table Container */}
                    <div className="bg-white rounded-[3.5rem] border border-neutral-100 overflow-hidden shadow-2xl shadow-[#064E3B]/5">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-neutral-50/50 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 border-b border-neutral-50">
                                    <th className="px-10 py-8">Account & Tenant</th>
                                    <th className="px-10 py-8">Billing Period</th>
                                    <th className="px-10 py-8">Amount</th>
                                    <th className="px-10 py-8">Proof</th>
                                    <th className="px-10 py-8">Status</th>
                                    <th className="px-10 py-8 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-50">
                                {transactions && transactions.length > 0 ? (
                                    transactions.map((tx) => (
                                        <tr key={tx.id} className="group hover:bg-emerald-50/10 transition-colors">
                                            <td className="px-10 py-8">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-[10px] font-black text-neutral-400 uppercase border border-neutral-50 shadow-sm overflow-hidden">
                                                        {(tx.booking?.tenant_name || tx.user?.name || '?').charAt(0)}
                                                    </div>
                                                    <div className="space-y-1">
                                                        <div className="flex items-center gap-2">
                                                            <div className="font-black text-[#064E3B] text-base tracking-tighter leading-none">
                                                                {tx.booking?.tenant_name || 'Guest'}
                                                            </div>
                                                            <div className="text-[7px] font-black text-white uppercase tracking-[0.2em] bg-emerald-600 px-2 py-0.5 rounded-md shadow-sm">Actual Tenant</div>
                                                        </div>
                                                        <div className="text-[10px] font-bold text-neutral-400 tracking-tight">
                                                            Booked by: <span className="text-neutral-500">{tx.user?.name}</span> <span className="text-neutral-300 font-medium ml-1">({tx.user?.email})</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <span className="font-bold text-neutral-600 uppercase tracking-widest text-[11px] bg-neutral-50 px-4 py-1.5 rounded-xl border border-neutral-100">
                                                    {tx.billing_month}
                                                </span>
                                            </td>
                                            <td className="px-10 py-8 font-black text-[#064E3B] text-lg">
                                                {formatPrice(tx.amount)}
                                            </td>
                                            <td className="px-10 py-8">
                                                {tx.payment_receipt_path ? (
                                                    <a href={`/storage/${tx.payment_receipt_path}`} target="_blank" className="inline-flex items-center gap-2 text-[10px] font-black text-emerald-600 hover:text-[#064E3B] uppercase tracking-widest group/link bg-emerald-50 px-4 py-2 rounded-xl transition-all border border-emerald-100/50">
                                                        View Proof
                                                        <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                                                    </a>
                                                ) : (
                                                    <span className="text-[10px] font-bold text-neutral-200 uppercase italic tracking-widest">No Proof</span>
                                                )}
                                            </td>
                                            <td className="px-10 py-8">
                                                <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border-2 ${
                                                    tx.status === 'paid' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                    tx.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                                    tx.status === 'rejected' ? 'bg-red-50 text-red-600 border-red-100' :
                                                    'bg-neutral-50 text-neutral-400 border-neutral-100'
                                                }`}>
                                                    {tx.status === 'paid' ? 'VERIFIED' : tx.status}
                                                </span>
                                            </td>
                                            <td className="px-10 py-8 text-right">
                                                <button 
                                                    onClick={() => handleEditClick(tx)}
                                                    className="px-6 py-3 bg-[#064E3B] text-white text-[9px] font-black rounded-2xl hover:bg-emerald-800 transition-all uppercase tracking-[0.2em] shadow-lg shadow-emerald-950/10 active:scale-95"
                                                >
                                                    Manage Action
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="px-10 py-32 text-center space-y-6 bg-neutral-50/20">
                                            <div className="text-neutral-200 text-7xl font-thin select-none">∅</div>
                                            <p className="text-[10px] font-black text-neutral-300 uppercase tracking-[0.5em] italic">No Transactions Requiring Attention</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>



            {/* Action / Edit Modal */}
            {editingTx && (
                <div className="fixed inset-0 bg-[#064E3B]/20 backdrop-blur-md z-50 flex items-center justify-center p-6">
                    <div className="bg-white w-full max-w-lg rounded-[3.5rem] p-12 shadow-2xl animate-in zoom-in-95 duration-300 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-50 rounded-full blur-3xl -mr-20 -mt-20 -z-10"></div>
                        
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-lg font-black text-emerald-600 uppercase border border-emerald-100">
                                {editingTx.user?.name ? editingTx.user.name.charAt(0) : '?'}
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-[#064E3B] tracking-tighter uppercase font-outfit leading-none">Manage Transaction</h3>
                                <p className="text-neutral-400 text-[10px] font-black uppercase tracking-widest mt-1 italic">{editingTx.user?.name || 'Unknown Tenant'}</p>
                            </div>
                        </div>
                        
                        <form onSubmit={submitEdit} className="space-y-8">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Nominal (IDR)</label>
                                    <input 
                                        type="number"
                                        className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-600 outline-none text-sm font-bold transition-all"
                                        value={data.amount}
                                        onChange={e => setData('amount', e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Billing Month</label>
                                    <input 
                                        type="text"
                                        className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-600 outline-none text-sm font-bold transition-all uppercase"
                                        value={data.billing_month}
                                        onChange={e => setData('billing_month', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Update Status</label>
                                <div className="grid grid-cols-3 gap-4">
                                    {[
                                        { id: 'pending', label: 'Pending', color: 'amber' },
                                        { id: 'paid', label: 'Verified', color: 'emerald' },
                                        { id: 'rejected', label: 'Rejected', color: 'red' }
                                    ].map((s) => (
                                        <button 
                                            key={s.id}
                                            type="button"
                                            onClick={() => setData('status', s.id)}
                                            className={`py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest border-2 transition-all ${
                                                data.status === s.id 
                                                    ? s.id === 'paid' ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-900/20' :
                                                      s.id === 'rejected' ? 'bg-red-600 text-white border-red-600 shadow-lg shadow-red-900/20' :
                                                      'bg-amber-500 text-white border-amber-500 shadow-lg shadow-amber-900/20'
                                                    : 'bg-neutral-50 text-neutral-400 border-neutral-100 hover:bg-neutral-100'
                                            }`}
                                        >
                                            {s.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Internal Note / Rejection Reason</label>
                                <textarea 
                                    className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-[#064E3B] outline-none text-sm font-bold min-h-[100px] transition-all"
                                    placeholder="Provide a note or reason for rejection here..."
                                    value={data.note}
                                    onChange={e => setData('note', e.target.value)}
                                />
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setEditingTx(null)} className="flex-1 py-5 bg-neutral-50 text-neutral-400 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-neutral-100 transition-all">Cancel</button>
                                <button type="submit" disabled={processing} className="flex-[2] py-5 bg-[#064E3B] text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-800 shadow-xl shadow-emerald-950/20 transition-all">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
