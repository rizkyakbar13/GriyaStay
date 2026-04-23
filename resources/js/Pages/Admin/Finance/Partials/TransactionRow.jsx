export default function TransactionRow({ tx, onEdit }) {
    return (
        <tr className="group hover:bg-emerald-50/10 transition-colors">
            <td className="px-10 py-8">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-[10px] font-black text-neutral-400 uppercase border border-neutral-50 shadow-sm overflow-hidden">
                        {(tx.tenant_name || '?').charAt(0)}
                    </div>
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <div className="font-black text-[#064E3B] text-base tracking-tighter leading-none">
                                {tx.tenant_name || 'Guest'}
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
                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(tx.amount)}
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
                    {tx.status === 'paid' ? 'VERIFIED' : tx.status.toUpperCase()}
                </span>
            </td>
            <td className="px-10 py-8 text-right">
                <button 
                    onClick={() => onEdit(tx)}
                    className="px-6 py-3 bg-[#064E3B] text-white text-[9px] font-black rounded-2xl hover:bg-emerald-800 transition-all uppercase tracking-[0.2em] shadow-lg shadow-emerald-950/10 active:scale-95"
                >
                    Manage Action
                </button>
            </td>
        </tr>
    );
}
