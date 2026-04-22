import MainLayout from '@/Layouts/MainLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Checkout({ transaction, bank_details }) {
    const { data, setData, post, processing, errors } = useForm({
        receipt: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('tenant.payment.receipt', transaction.id));
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <MainLayout>
            <Head title="Secure Payment - Griyastay" />
            <div className="pt-32 pb-24 px-6 lg:px-20 bg-[#FDFCFB] min-h-screen">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-12">
                        <span className="text-emerald-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Secure Transaction</span>
                        <h1 className="text-5xl font-black text-[#2D241E] leading-tight font-serif italic tracking-tighter">Manual <br/><span className="text-emerald-600 not-italic">Bank Transfer.</span></h1>
                    </div>

                    <div className="bg-white rounded-[3rem] shadow-2xl shadow-[#F5F2F0]/80 border border-[#F5F2F0] overflow-hidden mb-12">
                        <div className="p-12 bg-[#2D241E] text-white">
                            <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 mb-8">Official Bank Account</p>
                            <div className="space-y-6">
                                <div className="flex justify-between items-end border-b border-white/10 pb-6">
                                    <div>
                                        <p className="text-2xl font-black tracking-tighter italic">{bank_details.bank_name}</p>
                                        <p className="text-4xl font-mono tracking-widest mt-2">{bank_details.account_number}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-black opacity-40 uppercase tracking-widest">Account Holder</p>
                                        <p className="font-bold">{bank_details.account_holder}</p>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center bg-white/5 p-6 rounded-2xl">
                                    <span className="text-sm font-medium opacity-60">Total Amount</span>
                                    <span className="text-2xl font-black text-emerald-400">{formatPrice(transaction.amount)}</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-12">
                            <h3 className="text-xl font-black text-[#2D241E] mb-8 italic">Upload Payment Receipt</h3>
                            <form onSubmit={submit} className="space-y-8">
                                <div className="border-4 border-dashed border-[#F5F2F0] rounded-[2rem] p-12 text-center group hover:border-emerald-200 transition-colors relative cursor-pointer">
                                    <input 
                                        type="file" 
                                        className="absolute inset-0 opacity-0 cursor-pointer" 
                                        onChange={e => setData('receipt', e.target.files[0])}
                                    />
                                    {data.receipt ? (
                                        <div className="space-y-4">
                                            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
                                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                            </div>
                                            <p className="text-sm font-black text-[#2D241E]">{data.receipt.name}</p>
                                            <button type="button" onClick={() => setData('receipt', null)} className="text-[10px] font-black text-red-500 uppercase tracking-widest">Remove</button>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            <div className="w-16 h-16 bg-[#F5F2F0] text-[#8C837D] rounded-2xl flex items-center justify-center mx-auto group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors">
                                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                                            </div>
                                            <p className="text-sm font-bold text-[#8C837D]">Drop your image here or click to browse</p>
                                            <p className="text-[10px] text-[#E5E1DE] font-black uppercase tracking-widest">JPG, PNG (MAX. 2MB)</p>
                                        </div>
                                    )}
                                </div>
                                {errors.receipt && <p className="text-red-500 text-xs font-bold text-center mt-2">{errors.receipt}</p>}
                                
                                <button 
                                    className="w-full py-6 bg-[#2D241E] hover:bg-emerald-600 text-white font-black text-[10px] uppercase tracking-[0.4em] rounded-[2.5rem] shadow-2xl transition-all duration-500 active:scale-95 disabled:opacity-50"
                                    disabled={processing || !data.receipt}
                                >
                                    Submit Verification Request
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="text-center">
                        <p className="text-sm text-[#8C837D] font-medium leading-relaxed italic">
                            By submitting, your status will change to "Pending Verification". Quality check usually takes less than 1 hour during business hours.
                        </p>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
