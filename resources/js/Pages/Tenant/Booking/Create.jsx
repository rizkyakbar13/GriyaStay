import MainLayout from '@/Layouts/MainLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Create({ roomType }) {
    const { auth } = usePage().props;
    const [step, setStep] = useState(1);
    const { data, setData, post, processing, errors } = useForm({
        room_type_id: roomType.id,
        duration_months: 1,
        start_date: '',
        // Auto-filled from account
        name: auth.user.name,
        email: auth.user.email,
        phone: auth.user.phone || '', 
        // Mandatory tenant name
        tenant_name: '',
        receipt: null,
    });

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('tenant.booking')); // Assuming POST to the same route for simplicity or actual store route
    };

    const totalPrice = roomType.base_price * data.duration_months;

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const inputStyles = "w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-[1.5rem] focus:ring-4 focus:ring-emerald-500/20 focus:border-[#064E3B] font-bold text-neutral-800 transition-all outline-none";
    const labelStyles = "text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 ml-4 mb-3 block";

    return (
        <MainLayout>
            <Head title={`Pesan ${roomType.name}`} />
            
            <div className="max-w-4xl mx-auto py-24 px-6 lg:px-12">
                {/* Custom High-End Progress Header */}
                <div className="text-center mb-16 space-y-6">
                    <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100/50 mb-4">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                        <span className="text-[9px] font-black uppercase tracking-[0.4em]">Step {step} of 3</span>
                    </div>
                    <h1 className="text-5xl font-black text-[#064E3B] tracking-tighter italic font-serif leading-tight">
                        {step === 1 && "Reservasi Eksekutif 1"}
                        {step === 2 && "Reservasi Unit Eksekutif 2"}
                        {step === 3 && "Finalisasi Pembayaran"}
                    </h1>
                    <div className="flex items-center justify-center gap-4 pt-4">
                        {[1, 2, 3].map((s) => (
                            <div key={s} className={`h-2 rounded-full transition-all duration-1000 ${step === s ? 'w-16 bg-emerald-500' : step > s ? 'w-8 bg-emerald-800' : 'w-4 bg-neutral-200'}`}></div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-[3.5rem] border border-neutral-100 p-12 lg:p-20 shadow-[0_64px_128px_-32px_rgba(6,78,59,0.08)] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 -z-10"></div>
                    
                    <form onSubmit={handleSubmit} className="space-y-12">
                        {/* STEP 1: DURATION & STAR DATE */}
                        {step === 1 && (
                            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                                <div className="grid md:grid-cols-2 gap-12">
                                    <div className="space-y-4">
                                        <label className={labelStyles}>Durasi Sewa (Bulan)</label>
                                        <select 
                                            value={data.duration_months}
                                            onChange={e => setData('duration_months', parseInt(e.target.value))}
                                            className={inputStyles}
                                        >
                                            <option value={1}>1 Bulan</option>
                                            <option value={3}>3 Bulan</option>
                                            <option value={6}>6 Bulan</option>
                                            <option value={12}>12 Bulan (1 Tahun)</option>
                                        </select>
                                    </div>
                                    <div className="space-y-4">
                                        <label className={labelStyles}>Tanggal Mulai</label>
                                        <input 
                                            type="date" 
                                            value={data.start_date}
                                            onChange={e => setData('start_date', e.target.value)}
                                            className={inputStyles} 
                                        />
                                    </div>
                                </div>

                                <div className="p-10 bg-[#064E3B] rounded-[2.5rem] text-white flex justify-between items-center shadow-2xl">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Estimasi Total Investasi</p>
                                        <h4 className="text-3xl font-bold tracking-tight">{formatPrice(totalPrice)}</h4>
                                    </div>
                                    <button 
                                        type="button" 
                                        onClick={nextStep} 
                                        disabled={!data.start_date}
                                        className="h-16 px-10 bg-white text-[#064E3B] rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all disabled:opacity-30"
                                    >
                                        Lanjutkan
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* STEP 2: PERSONAL DATA */}
                        {step === 2 && (
                            <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
                                <div className="space-y-10">
                                    {/* Tenant Name (Mandatory) */}
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between ml-4">
                                            <label className={labelStyles.replace('mb-3', 'mb-0')}>Nama Penyewa (Penghuni)</label>
                                            <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded-full">Wajib Diisi</span>
                                        </div>
                                        <input 
                                            type="text" 
                                            placeholder="Masukkan nama orang yang akan menempati kamar"
                                            value={data.tenant_name}
                                            onChange={e => setData('tenant_name', e.target.value)}
                                            className={`${inputStyles} border-emerald-100 bg-white`} 
                                        />
                                        <p className="text-[10px] text-neutral-400 italic ml-4">Nama ini akan digunakan sebagai tanda bukti penyewa utama.</p>
                                    </div>

                                    <div className="h-[1px] bg-neutral-100"></div>

                                    {/* Account Data (Auto-filled) */}
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-4 ml-4">
                                            <span className="w-1 h-1 bg-neutral-300 rounded-full"></span>
                                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400">Data Akun Pemesan</h4>
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-8">
                                            <div className="space-y-4">
                                                <label className={labelStyles}>Nama Akun</label>
                                                <input 
                                                    type="text" 
                                                    value={data.name}
                                                    readOnly
                                                    className={`${inputStyles} opacity-60 cursor-not-allowed`} 
                                                />
                                            </div>
                                            <div className="space-y-4">
                                                <label className={labelStyles}>Alamat Email</label>
                                                <input 
                                                    type="email" 
                                                    value={data.email}
                                                    readOnly
                                                    className={`${inputStyles} opacity-60 cursor-not-allowed`} 
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <label className={labelStyles}>Nomor WhatsApp Terdata</label>
                                            <input 
                                                type="tel" 
                                                value={data.phone}
                                                onChange={e => setData('phone', e.target.value)}
                                                placeholder="Lengkapi nomor WhatsApp jika belum ada"
                                                className={inputStyles} 
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <button type="button" onClick={prevStep} className="flex-1 h-18 border-2 border-neutral-100 rounded-2xl font-black text-xs uppercase tracking-widest text-neutral-400 hover:bg-neutral-50 transition-all">Kembali</button>
                                    <button type="button" onClick={nextStep} disabled={!data.tenant_name || !data.email} className="flex-[2] h-18 bg-[#064E3B] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-emerald-800 transition-all">Konfirmasi & Bayar</button>
                                </div>
                            </div>
                        )}

                        {/* STEP 3: PAYMENT UPLOAD */}
                        {step === 3 && (
                            <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
                                <div className="p-12 bg-neutral-50 rounded-[3rem] border-2 border-dashed border-neutral-200 text-center space-y-8">
                                    <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto text-emerald-600 shadow-2xl">
                                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                                    </div>
                                    <div className="space-y-3">
                                        <h3 className="text-xl font-bold text-[#064E3B]">Unggah Bukti Transfer</h3>
                                        <p className="text-xs text-neutral-400 font-medium max-w-xs mx-auto">Transfer penuh senilai {formatPrice(totalPrice)} ke Bank BCA 883-049-2332 a/n Griyastay.</p>
                                    </div>
                                    <input 
                                        type="file" 
                                        onChange={e => setData('receipt', e.target.files[0])}
                                        className="block w-full text-xs text-neutral-500 file:mr-6 file:py-3 file:px-8 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-[#064E3B] file:text-white hover:file:bg-emerald-800 transition-all" 
                                    />
                                    {errors.receipt && <p className="text-red-500 text-xs font-bold italic">{errors.receipt}</p>}
                                </div>
                                <div className="flex gap-6">
                                    <button type="button" onClick={prevStep} className="flex-1 h-18 border-2 border-neutral-100 rounded-2xl font-black text-xs uppercase tracking-widest text-neutral-400 hover:bg-neutral-50 transition-all">Kembali</button>
                                    <button type="submit" disabled={processing || !data.receipt} className="flex-[2] h-18 bg-emerald-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-emerald-600 transition-all active:scale-95">
                                        Finalisasi Pesanan
                                    </button>
                                </div>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </MainLayout>
    );
}
