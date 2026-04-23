import { useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function TransactionModal({ tx, onClose }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        amount: '',
        billing_month: '',
        status: '',
        note: ''
    });

    useEffect(() => {
        if (tx) {
            setData({
                amount: tx.amount,
                billing_month: tx.billing_month,
                status: tx.status,
                note: tx.rejection_note || ''
            });
        }
    }, [tx]);

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.finance.update', tx.id), {
            onSuccess: () => {
                onClose();
                reset();
            }
        });
    };

    if (!tx) return null;

    return (
        <div className="fixed inset-0 bg-[#064E3B]/20 backdrop-blur-md z-50 flex items-center justify-center p-6">
            <div className="bg-white w-full max-w-lg rounded-[3.5rem] p-12 shadow-2xl animate-in zoom-in-95 duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-50 rounded-full blur-3xl -mr-20 -mt-20 -z-10"></div>
                
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-lg font-black text-emerald-600 uppercase border border-emerald-100">
                        {tx.user?.name ? tx.user.name.charAt(0) : '?'}
                    </div>
                    <div>
                        <h3 className="text-2xl font-black text-[#064E3B] tracking-tighter uppercase font-outfit leading-none">Manage Transaction</h3>
                        <p className="text-neutral-400 text-[10px] font-black uppercase tracking-widest mt-1 italic">{tx.user?.name || 'Unknown Tenant'}</p>
                    </div>
                </div>
                
                <form onSubmit={submit} className="space-y-8">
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
                            className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-[#064E3B] font-bold text-sm transition-all outline-none h-40 resize-none"
                            placeholder="Describe the issue you are experiencing..."
                            value={data.note}
                            onChange={e => setData('note', e.target.value)}
                        />
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button type="button" onClick={onClose} className="flex-1 py-5 bg-neutral-50 text-neutral-400 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-neutral-100 transition-all">Cancel</button>
                        <button type="submit" disabled={processing} className="flex-[2] py-5 bg-[#064E3B] text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-800 shadow-xl shadow-emerald-950/20 transition-all">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
