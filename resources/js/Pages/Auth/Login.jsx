import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Log in" />
            <div className="min-h-screen flex text-[#2D241E] bg-[#FDFCFB]">
                
                {/* Left Side: Editorial Style Image */}
                <div className="hidden lg:flex lg:w-1/2 relative bg-[#064E3B] overflow-hidden">
                    <img 
                        src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" 
                        alt="Griyastay Property" 
                        className="absolute inset-0 w-full h-full object-cover scale-110 opacity-70 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B] via-transparent to-transparent opacity-60" />

                    <div className="absolute inset-x-0 bottom-0 p-24 text-white z-10">
                        <div className="w-16 h-1 bg-emerald-500 mb-8 rounded-full"></div>
                        <h2 className="text-7xl font-bold mb-8 leading-[1.1] italic tracking-tighter font-outfit">
                            Selamat <br/>Datang <span className="text-emerald-400 font-serif not-italic text-5xl font-light underline underline-offset-8">Kembali.</span>
                        </h2>
                        <p className="text-lg font-medium text-emerald-100/60 max-w-md leading-relaxed">Kelola hunian Anda dengan kemudahan standar butik yang dirancang khusus untuk kenyamanan Anda di Griyastay.</p>
                    </div>
                </div>

                {/* Right Side: Clean Login Form */}
                <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 bg-white relative overflow-hidden">
                    {/* Subtle Background Elements */}
                    <div className="absolute -top-20 -right-20 w-80 h-80 bg-emerald-50 rounded-full blur-[100px] opacity-50"></div>
                    
                    <div className="w-full max-w-md relative z-10">
                        <div className="mb-16 flex flex-col items-center lg:items-start">
                            <div className="w-16 h-16 bg-emerald-50 rounded-3xl flex items-center justify-center text-emerald-600 mb-8 shadow-inner">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                            </div>
                            <h1 className="text-5xl font-bold text-[#064E3B] mb-4 tracking-tighter italic font-outfit text-center lg:text-left">Sign In</h1>
                            <p className="text-neutral-400 font-medium text-sm text-center lg:text-left">Masukkan akun Griyastay Anda untuk melanjutkan.</p>
                        </div>

                        {status && (
                            <div className="mb-8 p-5 bg-emerald-50 rounded-2xl text-[10px] uppercase tracking-widest font-black text-emerald-600 border border-emerald-100/50">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-8">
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
                                        isFocused={true}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="admin@griyastay.com"
                                    />
                                </div>
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center mb-1">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">Password</label>
                                    {canResetPassword && (
                                        <Link
                                            href={route('password.request')}
                                            className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 hover:text-emerald-700 underline underline-offset-4"
                                        >
                                            Forgot?
                                        </Link>
                                    )}
                                </div>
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
                                        autoComplete="current-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="••••••••"
                                    />
                                </div>
                                <InputError message={errors.password} className="mt-2" />
                            </div>

                            <div className="flex items-center justify-between py-2">
                                <label className="flex items-center cursor-pointer group">
                                    <Checkbox
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="w-5 h-5 text-emerald-600 border-neutral-200 rounded-lg focus:ring-emerald-500/20 bg-neutral-50"
                                    />
                                    <span className="ms-3 text-[11px] font-bold text-neutral-400 group-hover:text-[#064E3B] transition-colors uppercase tracking-widest">Ingat Saya</span>
                                </label>
                            </div>

                            <div className="pt-6">
                                <button
                                    className="w-full py-5 bg-[#064E3B] hover:bg-emerald-800 text-white font-black text-[10px] uppercase tracking-[0.4em] rounded-[1.5rem] shadow-2xl shadow-emerald-900/30 transition-all duration-500 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
                                    disabled={processing}
                                >
                                    Log In Securely
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7-7 7" /></svg>
                                </button>
                            </div>

                            <div className="pt-10 text-center">
                                <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">
                                    Belum memiliki akun?{' '}
                                    <Link href={route('register')} className="text-emerald-600 hover:text-emerald-700 font-black underline underline-offset-4 decoration-2">
                                        Daftar Sekarang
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
