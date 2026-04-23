import MainLayout from '@/Layouts/MainLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import Step1Config from './Partials/Step1Config';
import Step2Personal from './Partials/Step2Personal';
import Step3Payment from './Partials/Step3Payment';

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

                        <form onSubmit={handleSubmit}>
                            {step === 1 && (
                                <Step1Config 
                                    data={data} 
                                    setData={setData} 
                                    roomType={roomType} 
                                    totalPrice={totalPrice} 
                                    nextStep={nextStep} 
                                    errors={errors} 
                                    formatPrice={formatPrice} 
                                />
                            )}

                            {step === 2 && (
                                <Step2Personal 
                                    data={data} 
                                    setData={setData} 
                                    auth={auth} 
                                    nextStep={nextStep} 
                                    prevStep={prevStep} 
                                    errors={errors} 
                                />
                            )}

                            {step === 3 && (
                                <Step3Payment 
                                    data={data} 
                                    setData={setData} 
                                    totalPrice={totalPrice} 
                                    prevStep={prevStep} 
                                    processing={processing} 
                                    errors={errors} 
                                    formatPrice={formatPrice} 
                                />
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
