import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Register" />
            <div className="min-h-screen flex text-[#2D241E] bg-[#FDFCFB]">
                
                {/* Left Side: Editorial Style Image */}
                <div className="hidden lg:flex lg:w-1/2 relative bg-[#064E3B] order-2 overflow-hidden">
                    <img 
                        src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" 
                        alt="Griyastay Interior" 
                        className="absolute inset-0 w-full h-full object-cover scale-110 opacity-70 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B] via-transparent to-transparent opacity-60" />

                    <div className="absolute inset-x-0 bottom-0 p-24 text-white z-10">
                        <div className="w-16 h-1 bg-emerald-500 mb-8 rounded-full"></div>
                        <h2 className="text-7xl font-bold mb-8 leading-[1.1] italic tracking-tighter font-outfit">
                            Mulai <br/>Hunian <span className="text-emerald-400 font-serif not-italic text-5xl font-light underline underline-offset-8">Eksklusif.</span>
                        </h2>
                        <p className="text-lg font-medium text-emerald-100/60 max-w-md leading-relaxed">Bergabunglah dengan komunitas eksklusif Griyastay dan nikmati standar hunian yang mendefinisikan kenyamanan masa depan.</p>
                    </div>
                </div>

                {/* Right Side: Clean Register Form */}
                <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 bg-white order-1 relative overflow-hidden">
                    {/* Subtle Background Elements */}
                    <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-50 rounded-full blur-[100px] opacity-50"></div>
                    
                    <div className="w-full max-w-md relative z-10">
                        <div className="mb-16 flex flex-col items-center lg:items-start">
                            <div className="w-16 h-16 bg-emerald-50 rounded-3xl flex items-center justify-center text-emerald-600 mb-8 shadow-inner">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>
                            </div>
                            <h1 className="text-5xl font-bold text-[#064E3B] mb-4 tracking-tighter italic font-outfit text-center lg:text-left">Register</h1>
                            <p className="text-neutral-400 font-medium text-sm text-center lg:text-left">Daftarkan diri Anda untuk menjadi bagian dari Griyastay.</p>
                        </div>

                        <form onSubmit={submit} className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">Nama Lengkap</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-6 flex items-center text-neutral-300 group-focus-within:text-emerald-500 transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                    </div>
                                    <TextInput
                                        id="name"
                                        name="name"
                                        value={data.name}
                                        className="block w-full bg-neutral-50 border border-neutral-100 rounded-2xl py-5 pl-16 pr-8 text-sm font-bold text-[#064E3B] focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
                                        autoComplete="name"
                                        isFocused={true}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Nama Lengkap Anda"
                                        required
                                    />
                                </div>
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">Email Address</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-6 flex items-center text-neutral-300 group-focus-within:text-emerald-500 transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 00-2 2z" /></svg>
                                    </div>
                                    <TextInput
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        className="block w-full bg-neutral-50 border border-neutral-100 rounded-2xl py-5 pl-16 pr-8 text-sm font-bold text-[#064E3B] focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
                                        autoComplete="username"
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="email@example.com"
                                        required
                                    />
                                </div>
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">Password</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-6 flex items-center text-neutral-300 group-focus-within:text-emerald-500 transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                        </div>
                                        <TextInput
                                            id="password"
                                            type="password"
                                            name="password"
                                            value={data.password}
                                            className="block w-full bg-neutral-50 border border-neutral-100 rounded-2xl py-5 pl-16 pr-8 text-sm font-bold text-[#064E3B] focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
                                            autoComplete="new-password"
                                            onChange={(e) => setData('password', e.target.value)}
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                    <InputError message={errors.password} className="mt-2" />
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">Konfirmasi</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-6 flex items-center text-neutral-300 group-focus-within:text-emerald-500 transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                        </div>
                                        <TextInput
                                            id="password_confirmation"
                                            type="password"
                                            name="password_confirmation"
                                            value={data.password_confirmation}
                                            className="block w-full bg-neutral-50 border border-neutral-100 rounded-2xl py-5 pl-16 pr-8 text-sm font-bold text-[#064E3B] focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
                                            autoComplete="new-password"
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                    <InputError message={errors.password_confirmation} className="mt-2" />
                                </div>
                            </div>

                            <div className="pt-8">
                                <button
                                    className="w-full py-5 bg-[#064E3B] hover:bg-emerald-800 text-white font-black text-[10px] uppercase tracking-[0.4em] rounded-[1.5rem] shadow-2xl shadow-emerald-900/30 transition-all duration-500 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
                                    disabled={processing}
                                >
                                    Create Residency Account
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7-7 7" /></svg>
                                </button>
                            </div>
                            
                            <div className="pt-10 text-center">
                                <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">
                                    Sudah memiliki akun?{' '}
                                    <Link
                                        href={route('login')}
                                        className="text-emerald-600 hover:text-emerald-700 font-black underline underline-offset-4 decoration-2"
                                    >
                                        Login Sekarang
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
