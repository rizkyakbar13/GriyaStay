import MainLayout from '@/Layouts/MainLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';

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

    const [totalPrice, setTotalPrice] = useState(roomType.base_price);

    useEffect(() => {
        setTotalPrice(roomType.base_price * data.duration_months);
    }, [data.duration_months, roomType.base_price]);

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Step 3 submission
        post(route('tenant.booking.store'));
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const inputStyles = "w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-[1.5rem] focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-600 font-bold text-neutral-800 transition-all outline-none";
    const labelStyles = "text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 ml-4 mb-3 block";

    return (
        <MainLayout auth={auth}>
            <Head title={`Reservasi ${roomType.name} - Griyastay`} />
            
            <div className="bg-[#FDFCFB] min-h-screen pt-32 pb-40">
                <div className="max-w-4xl mx-auto px-6 lg:px-12">
                    {/* Progress Header */}
                    <div className="text-center mb-16 space-y-6">
                        <div className="inline-flex items-center gap-3 px-4 py-2 bg-emerald-50 rounded-2xl border border-emerald-100/50">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                            <h3 className="text-[#064E3B] font-black uppercase tracking-[0.3em] text-[9px]">Step {step} of 3</h3>
                        </div>
                        <h1 className="text-5xl font-black text-[#064E3B] tracking-tighter italic font-outfit leading-tight">
                            {step === 1 && "Select Configuration"}
                            {step === 2 && "Personal Details"}
                            {step === 3 && "Final Verification"}
                        </h1>
                        <div className="flex items-center justify-center gap-4 pt-4">
                            {[1, 2, 3].map((s) => (
                                <div key={s} className={`h-1.5 rounded-full transition-all duration-1000 ${step === s ? 'w-24 bg-emerald-500' : step > s ? 'w-12 bg-emerald-800' : 'w-4 bg-neutral-200'}`}></div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-[4rem] border border-neutral-100 p-12 lg:p-20 shadow-[0_64px_128px_-32px_rgba(6,78,59,0.06)] relative overflow-hidden">
                        {/* Decorative Background Elements */}
                        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-50 rounded-full blur-[100px] -mr-40 -mt-40 -z-10"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-50 rounded-full blur-[80px] -ml-32 -mb-32 -z-10"></div>

                        <form onSubmit={handleSubmit} className="space-y-12">
                            {/* STEP 1: CONFIGURATION */}
                            {step === 1 && (
                                <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                                    <div className="p-10 bg-emerald-50 rounded-[2.5rem] border border-emerald-100 flex items-center gap-8">
                                        <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                                            <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=200&q=80" alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Selected Unit</p>
                                            <h4 className="text-3xl font-black text-[#064E3B] tracking-tighter">{roomType.name}</h4>
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-12">
                                        <div className="space-y-4">
                                            <label className={labelStyles}>Rental Duration (Months)</label>
                                            <div className="grid grid-cols-2 gap-4">
                                                {[1, 3, 6, 12].map((m) => (
                                                    <button 
                                                        key={m}
                                                        type="button"
                                                        onClick={() => setData('duration_months', m)}
                                                        className={`py-5 rounded-2xl font-bold text-sm transition-all border-2 ${data.duration_months === m ? 'bg-[#064E3B] text-white border-[#064E3B] shadow-xl' : 'bg-neutral-50 text-neutral-400 border-neutral-100 hover:bg-neutral-100'}`}
                                                    >
                                                        {m} Months
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <label className={labelStyles}>Start Date</label>
                                            <input 
                                                type="date" 
                                                value={data.start_date}
                                                onChange={e => setData('start_date', e.target.value)}
                                                className={inputStyles} 
                                            />
                                            {errors.start_date && <p className="text-red-500 text-[10px] font-bold ml-4 uppercase">{errors.start_date}</p>}
                                        </div>
                                    </div>

                                    <div className="pt-8 flex justify-between items-center border-t border-neutral-50">
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-neutral-300">Investment Total</p>
                                            <p className="text-3xl font-black text-[#064E3B] tracking-tighter">{formatPrice(totalPrice)}</p>
                                        </div>
                                        <button 
                                            type="button" 
                                            onClick={nextStep}
                                            disabled={!data.start_date}
                                            className="px-12 py-5 bg-[#064E3B] text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-emerald-800 transition-all disabled:opacity-20"
                                        >
                                            Next Step
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* STEP 2: PERSONAL DATA */}
                            {step === 2 && (
                                <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
                                    <div className="space-y-10">
                                        <div className="space-y-6">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 ml-4">
                                                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 mb-0">Guest Name (Occupant)</label>
                                                <label className="flex items-center gap-3 cursor-pointer group">
                                                    <div className="relative">
                                                        <input 
                                                            type="checkbox" 
                                                            className="peer sr-only"
                                                            onChange={(e) => {
                                                                if (e.target.checked) setData('tenant_name', auth.user.name);
                                                                else setData('tenant_name', '');
                                                            }}
                                                        />
                                                        <div className="w-10 h-6 bg-neutral-100 rounded-full peer-checked:bg-emerald-500 transition-all duration-300"></div>
                                                        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 peer-checked:translate-x-4"></div>
                                                    </div>
                                                    <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-emerald-600 transition-colors">I am the occupant</span>
                                                </label>
                                            </div>
                                            <input 
                                                type="text" 
                                                value={data.tenant_name}
                                                onChange={e => setData('tenant_name', e.target.value)}
                                                placeholder="Enter the full name of the person who will occupy the room"
                                                className={inputStyles}
                                            />
                                            {errors.tenant_name && <p className="text-red-500 text-[10px] font-bold ml-4 uppercase">{errors.tenant_name}</p>}
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-8">
                                            <div className="space-y-4">
                                                <label className={labelStyles}>Email Address</label>
                                                <input 
                                                    type="email" 
                                                    value={data.email}
                                                    readOnly
                                                    className={`${inputStyles} opacity-50 cursor-not-allowed`}
                                                />
                                            </div>
                                            <div className="space-y-4">
                                                <label className={labelStyles}>WhatsApp Number</label>
                                                <input 
                                                    type="tel" 
                                                    value={data.phone}
                                                    onChange={e => setData('phone', e.target.value)}
                                                    placeholder="0812..."
                                                    className={inputStyles}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-8 flex gap-6">
                                        <button type="button" onClick={prevStep} className="flex-1 py-5 border-2 border-neutral-100 text-neutral-300 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-neutral-50 transition-all">Previous</button>
                                        <button 
                                            type="button" 
                                            onClick={nextStep}
                                            disabled={!data.tenant_name || !data.phone}
                                            className="flex-[2] py-5 bg-[#064E3B] text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-emerald-800 transition-all disabled:opacity-20"
                                        >
                                            Confirm Details
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* STEP 3: PAYMENT */}
                            {step === 3 && (
                                <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
                                    <div className="p-12 bg-neutral-50 rounded-[3rem] border-2 border-dashed border-neutral-200 text-center space-y-8">
                                        <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center mx-auto text-emerald-600 shadow-xl border border-neutral-100">
                                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                                        </div>
                                        <div className="space-y-3">
                                            <h3 className="text-2xl font-black text-[#064E3B] tracking-tight">Payment Instructions</h3>
                                            <p className="text-sm text-neutral-400 font-medium max-w-sm mx-auto leading-relaxed">
                                                Please transfer a total of <span className="text-[#064E3B] font-black">{formatPrice(totalPrice)}</span> to the account <span className="font-bold">BCA 883-049-2332</span> a/n Griyastay Management.
                                            </p>
                                        </div>

                                        <div className="pt-4">
                                            <input 
                                                type="file" 
                                                onChange={e => setData('receipt', e.target.files[0])}
                                                className="block w-full text-[10px] text-neutral-400 file:mr-6 file:py-4 file:px-10 file:rounded-2xl file:border-0 file:text-[10px] file:font-black file:bg-[#064E3B] file:text-white hover:file:bg-emerald-800 transition-all cursor-pointer" 
                                            />
                                            {errors.receipt && <p className="text-red-500 text-[10px] font-bold mt-4 uppercase">{errors.receipt}</p>}
                                        </div>
                                    </div>

                                    <div className="pt-8 flex gap-6">
                                        <button type="button" onClick={prevStep} className="flex-1 py-5 border-2 border-neutral-100 text-neutral-300 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-neutral-50 transition-all">Back</button>
                                        <button 
                                            type="submit" 
                                            disabled={processing || !data.receipt}
                                            className="flex-[2] py-5 bg-emerald-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-emerald-600 transition-all disabled:opacity-50 active:scale-95"
                                        >
                                            Finalize Booking
                                        </button>
                                    </div>
                                </div>
                            )}
                        </form>
                    </div>

                    <div className="mt-16 text-center">
                        <p className="text-xs text-neutral-300 font-bold uppercase tracking-widest">Secured Reservation System</p>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
