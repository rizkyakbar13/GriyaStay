import { Link } from '@inertiajs/react';

export default function TransactionRow({ tx }) {
    return (
        <tr className="group hover:bg-emerald-50/10 transition-colors border-b border-neutral-100 last:border-0">
            <td className="px-10 py-10">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-3xl bg-neutral-100 flex items-center justify-center text-[10px] font-black text-neutral-400 uppercase border border-neutral-50 shadow-sm transition-all group-hover:scale-105 group-hover:bg-white group-hover:shadow-xl">
                        {tx.billing_month.charAt(0)}
                    </div>
                    <div className="space-y-1">
                        <div className="font-black text-[#064E3B] text-xl tracking-tighter leading-none">
                            {tx.billing_month}
                        </div>
                        <div className="text-[10px] font-bold text-neutral-300 uppercase tracking-widest italic">Reference: #GRY-{tx.id.toString().padStart(4, '0')}</div>
                    </div>
                </div>
            </td>
            <td className="px-10 py-10 font-black text-[#064E3B] text-2xl">
                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(tx.amount)}
            </td>
            <td className="px-10 py-10">
                <div className="flex flex-col gap-3">
                    <span className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest border-2 w-fit ${
                        tx.status === 'paid' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        tx.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                        tx.status === 'rejected' ? 'bg-red-50 text-red-600 border-red-100' :
                        'bg-neutral-50 text-neutral-400 border-neutral-100'
                    }`}>
                        {tx.status === 'paid' ? 'VERIFIED' : tx.status.toUpperCase()}
                    </span>
                    {tx.status === 'rejected' && tx.rejection_note && (
                        <p className="text-[9px] font-bold text-red-400 italic max-w-[200px]">Note: {tx.rejection_note}</p>
                    )}
                </div>
            </td>
            <td className="px-10 py-10 text-right">
                <div className="flex items-center justify-end gap-4">
                    {tx.payment_receipt_path && (
                        <a 
                            href={`/storage/${tx.payment_receipt_path}`} 
                            target="_blank"
                            className="text-[10px] font-black text-emerald-600 hover:text-emerald-700 uppercase tracking-widest bg-emerald-50 px-4 py-2 rounded-xl transition-all"
                        >
                            View Proof
                        </a>
                    )}
                    {tx.status === 'paid' ? (
                        <div className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] flex items-center justify-end gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            Complete
                        </div>
                    ) : (
                        <Link 
                            href={route('tenant.payment.checkout', tx.id)}
                            className="px-8 py-4 bg-[#064E3B] text-white text-[10px] font-black rounded-2xl hover:bg-emerald-800 transition-all uppercase tracking-[0.2em] shadow-xl shadow-emerald-950/10 active:scale-95 inline-block"
                        >
                            {tx.status === 'rejected' ? 'Re-upload' : 'Pay Now'}
                        </Link>
                    )}
                </div>
            </td>
        </tr>
    );
}
