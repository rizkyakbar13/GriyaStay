import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, router, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ transactions }) {
    const { data, setData, post, processing } = useForm({
        note: ''
    });
    const [rejectingId, setRejectingId] = useState(null);

    const handleReject = (e) => {
        e.preventDefault();
        post(route('admin.finance.reject', rejectingId), {
            onSuccess: () => {
                setRejectingId(null);
            }
        });
    };

    const handleApprove = (tx) => {
        if (confirm('Konfirmasi pembayaran ini sebagai LUNAS?')) {
            router.post(route('admin.finance.approve', tx.id), {}, {
                onSuccess: () => {
                    // This is the "fetching API" for notification
                    // We use a placeholder URL as requested
                    const message = `Halo ${tx.user.name}, pembayaran Anda untuk bulan ${tx.billing_month} sebesar ${formatPrice(tx.amount)} telah DISETUJUI. Terima kasih! - Griyastay`;
                    
                    // Sending notification via Fonnte or similar API
                    fetch('https://api.fonnte.com/send', {
                        method: 'POST',
                        headers: {
                            'Authorization': 'TOKEN_NOTIFIKASI_ANDA', // Replace with actual token
                        },
                        body: new URLSearchParams({
                            'target': tx.user.phone || '081234567890',
                            'message': message
                        })
                    }).then(res => {
                        console.log('Notification sent:', res);
                    }).catch(err => {
                        console.error('Notification failed:', err);
                    });

                    // Optional: Open WhatsApp Web as fallback/alternative
                    // const waUrl = `https://wa.me/${tx.user.phone}?text=${encodeURIComponent(message)}`;
                    // window.open(waUrl, '_blank');
                }
            });
        }
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <AdminLayout>
            <Head title="Verifikasi Keuangan - Griyastay" />
            
            <div className="py-12 px-6 lg:px-12 bg-white min-h-screen">
                <div className="max-w-7xl mx-auto space-y-12">
                    
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="w-8 h-1 bg-emerald-500 rounded-full"></span>
                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400">Finance & Verification</p>
                        </div>
                        <h1 className="text-5xl font-bold text-[#064E3B] tracking-tight">Verifikasi Pembayaran.</h1>
                        <p className="text-neutral-400 font-medium max-w-2xl">Merekam status keuangan Lunas dan memverifikasi bukti bayar secara instan tanpa sistem tunggakan.</p>
                    </div>

                    <div className="bg-white rounded-[2.5rem] border border-neutral-100 overflow-hidden shadow-2xl shadow-[#064E3B]/5">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-neutral-50 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">
                                    <th className="px-8 py-6">Penyewa</th>
                                    <th className="px-8 py-6">Bulan Tagihan</th>
                                    <th className="px-8 py-6">Nominal</th>
                                    <th className="px-8 py-6">Bukti</th>
                                    <th className="px-8 py-6">Status</th>
                                    <th className="px-8 py-6 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-50">
                                {transactions && transactions.map((tx) => (
                                    <tr key={tx.id} className="group hover:bg-neutral-50/50 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="font-bold text-neutral-800">{tx.user?.name}</div>
                                            <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{tx.user?.email}</div>
                                        </td>
                                        <td className="px-8 py-6 font-bold text-neutral-600 uppercase tracking-widest text-xs">
                                            {tx.billing_month}
                                        </td>
                                        <td className="px-8 py-6 font-black text-[#064E3B]">
                                            {formatPrice(tx.amount)}
                                        </td>
                                        <td className="px-8 py-6">
                                            {tx.payment_receipt_path ? (
                                                <a href={`/storage/${tx.payment_receipt_path}`} target="_blank" className="inline-flex items-center gap-2 text-[10px] font-black text-emerald-600 hover:underline uppercase tracking-widest">
                                                    Lihat Bukti
                                                </a>
                                            ) : (
                                                <span className="text-[10px] font-bold text-neutral-300 uppercase italic">No Proof</span>
                                            )}
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                                                tx.status === 'paid' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                tx.status === 'pending' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                                                tx.status === 'rejected' ? 'bg-red-50 text-red-600 border-red-100' :
                                                'bg-neutral-50 text-neutral-400 border-neutral-100'
                                            }`}>
                                                {tx.status === 'paid' ? 'LUNAS' : tx.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            {tx.status === 'pending' && (
                                                <div className="flex justify-end gap-3">
                                                    <button 
                                                        onClick={() => handleApprove(tx)}
                                                        disabled={processing}
                                                        className="px-6 py-2 bg-emerald-600 text-white text-[10px] font-black rounded-lg hover:bg-emerald-700 transition-all uppercase tracking-widest"
                                                    >
                                                        Approve
                                                    </button>
                                                    <button 
                                                        onClick={() => setRejectingId(tx.id)}
                                                        disabled={processing}
                                                        className="px-6 py-2 bg-red-50 text-red-600 text-[10px] font-black rounded-lg hover:bg-red-100 transition-all uppercase tracking-widest"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Rejection Modal */}
            {rejectingId && (
                <div className="fixed inset-0 bg-[#064E3B]/20 backdrop-blur-sm z-50 flex items-center justify-center p-6">
                    <div className="bg-white w-full max-w-md rounded-[2.5rem] p-12 shadow-2xl animate-in zoom-in-95 duration-300">
                        <h3 className="text-2xl font-bold text-[#064E3B] mb-4 tracking-tight">Tolak Pembayaran</h3>
                        <p className="text-neutral-500 text-sm mb-8">Berikan alasan mengapa pembayaran ini ditolak agar penyewa dapat mengetahuinya.</p>
                        <form onSubmit={handleReject} className="space-y-6">
                            <textarea 
                                className="w-full px-6 py-4 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none text-sm font-bold min-h-[120px]"
                                placeholder="Cth: Bukti transfer tidak terbaca / Nominal tidak sesuai..."
                                value={data.note}
                                onChange={e => setData('note', e.target.value)}
                                required
                            />
                            <div className="flex gap-4">
                                <button type="button" onClick={() => setRejectingId(null)} className="flex-1 py-4 bg-neutral-50 text-neutral-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-neutral-100">Batal</button>
                                <button type="submit" disabled={processing} className="flex-1 py-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-red-700 shadow-xl shadow-red-900/20">Konfirmasi Tolak</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
