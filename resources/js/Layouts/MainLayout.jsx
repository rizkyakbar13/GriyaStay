import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function MainLayout({ children }) {
    const { url, props } = usePage();
    const { auth } = props;
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/#home' },
        { name: 'About', href: '/#about' },
        { name: 'Catalog', href: '/#catalog' },
        { name: 'Helpdesk', href: auth?.user ? route('tenant.helpdesk') : '/#support' },
    ];

    return (
        <div className="min-h-screen bg-white text-neutral-900 font-sans selection:bg-emerald-800 selection:text-white">
            {/* Professional Forest Green Navbar */}
            <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
                scrolled ? 'bg-white shadow-md py-4' : 'bg-white/95 backdrop-blur-sm py-6'
            }`}>
                <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
                    <Link href="/" className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-[#064E3B] rounded-xl flex items-center justify-center shadow-lg hover:rotate-6 transition-transform">
                            <ApplicationLogo className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex flex-col -space-y-1">
                            <span className="text-xl font-black tracking-tighter text-[#064E3B]">
                                GRIYA<span className="text-emerald-500">STAY</span>
                            </span>
                            <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-neutral-400">Exclusive Living</span>
                        </div>
                    </Link>

                    {/* Navigation Menu */}
                    <div className="hidden md:flex items-center space-x-12">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.name} 
                                href={link.href} 
                                className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 hover:text-[#064E3B] transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Refined & Simple Auth Area */}
                    <div className="flex items-center">
                        {auth?.user ? (
                            <div className="flex items-center gap-6">
                                <Link 
                                    href={auth.user.role === 'admin' ? route('admin.dashboard') : route('tenant.dashboard')} 
                                    className="flex items-center gap-4 group"
                                >
                                    <div className="flex flex-col items-end">
                                        <span className="text-[11px] font-black text-[#064E3B] uppercase tracking-[0.2em]">Dashboard</span>
                                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{auth.user.name}</span>
                                    </div>
                                    <div className="w-11 h-11 rounded-full bg-[#064E3B] flex items-center justify-center text-white shadow-xl group-hover:bg-emerald-600 transition-all duration-300">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                    </div>
                                </Link>

                                <div className="w-[1px] h-6 bg-neutral-100"></div>

                                <Link 
                                    href={route('logout')} 
                                    method="post" 
                                    as="button"
                                    className="p-2 text-neutral-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                                    title="Logout"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                                </Link>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-10">
                                <Link href={route('login')} className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 hover:text-[#064E3B] transition-all">Login</Link>
                                <Link href={route('register')} className="px-10 py-4 bg-[#064E3B] text-white text-[10px] font-black rounded-full hover:bg-emerald-800 shadow-xl shadow-emerald-900/20 transition-all tracking-[0.2em] uppercase">
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            <main className="pt-20">
                {children}
            </main>

            {/* Floating WhatsApp Button */}
            <a 
                href="https://wa.me/6281234567890?text=Halo%20Admin%20Griyastay,%20saya%20ingin%20bertanya%20mengenai..." 
                target="_blank"
                className="fixed bottom-10 right-10 z-[60] bg-[#25D366] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300"
            >
                <svg className="w-8 h-8 fill-white" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.767 5.767 0 1.267.405 2.436 1.094 3.391l-.718 2.628 2.688-.705c.827.464 1.776.732 2.788.732 3.161 0 5.733-2.572 5.733-5.733-.001-3.169-2.579-5.747-5.718-5.747zm3.111 8.216c-.161.454-.805.811-1.127.859-.322.048-.737.081-1.228-.112-.491-.194-1.17-.432-1.996-1.168-.66-.588-1.109-1.309-1.109-1.309s-.048-.065-.048-.114c0-.048.048-.113.048-.113.097-.097.226-.226.339-.339.113-.113.145-.194.226-.324.081-.13.048-.258.016-.388l-.485-1.164c-.161-.388-.339-.324-.485-.324-.145-.016-.307-.016-.468-.016-.161 0-.419.065-.63.291s-.824.811-.824 1.979c0 1.165.84 2.296.953 2.458.113.162 1.649 2.52 3.999 3.538 2.349 1.018 2.349.679 2.775.63.426-.048 1.373-.55 1.567-1.083.194-.533.194-.986.136-1.083zM12 0C5.38 0 0 5.404 0 12.06c0 2.129.547 4.143 1.517 5.9l-1.517 5.54 5.617-1.464c1.71.91 3.65 1.42 5.7 1.42C18.62 23.456 24 18.052 24 11.396 24 4.74 18.62 0 12 0z"/></svg>
            </a>

            {/* Premium Footer */}
            <footer className="bg-[#0b1b16] py-20 px-6 lg:px-20 text-neutral-400 border-t border-emerald-900/30">
                <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16 text-left">
                    <div className="md:col-span-1">
                        <div className="flex items-center space-x-3 text-white mb-8">
                             <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                                <ApplicationLogo className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter">GRIYA<span className="text-emerald-500">STAY</span></span>
                        </div>
                        <p className="text-sm font-medium opacity-80 leading-relaxed">Hunian eksklusif dengan fasilitas premium untuk generasi produktif. Kenyamanan Anda adalah prioritas kami.</p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[10px]">Akses Cepat</h4>
                        <ul className="space-y-4 text-sm font-bold uppercase tracking-wider text-[11px]">
                            <li><Link href="/" className="hover:text-emerald-400 transition">Koleksi Kamar</Link></li>
                            <li><Link href="/tenant/helpdesk" className="hover:text-emerald-400 transition">Pusat Bantuan</Link></li>
                            <li><Link href="/#about" className="hover:text-emerald-400 transition">Tentang Kami</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[10px]">Kontak</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-center space-x-3 italic">
                                <span className="text-emerald-500">•</span>
                                <span>admin@griyastay.com</span>
                            </li>
                            <li className="flex items-center space-x-3 italic">
                                <span className="text-emerald-500">•</span>
                                <span>+62 812 3456 7890</span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[10px]">Lokasi</h4>
                        <p className="text-sm italic">Jl. Eksklusif No. 1, Jakarta Selatan, Indonesia</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
