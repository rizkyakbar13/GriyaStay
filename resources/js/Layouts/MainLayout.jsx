import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function MainLayout({ children }) {
    const { url, props } = usePage();
    const { auth } = props;
    const [scrolled, setScrolled] = useState(false);

    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // Scroll Spy Logic for Home Page
            if (window.location.pathname === '/') {
                const sections = ['home', 'about', 'catalog', 'support'];
                const current = sections.find(section => {
                    const el = document.getElementById(section);
                    if (el) {
                        const rect = el.getBoundingClientRect();
                        return rect.top >= -100 && rect.top <= 300;
                    }
                    return false;
                });
                if (current) setActiveSection(current);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/', section: 'home' },
        { name: 'About', href: window.location.pathname === '/' ? '#about' : route('about'), section: 'about' },
        { name: 'Catalog', href: window.location.pathname === '/' ? '#catalog' : route('tenant.catalog'), section: 'catalog' },
        { name: 'Helpdesk', href: auth?.user ? route('tenant.helpdesk') : '#support', section: 'support' },
        ...(auth?.user && auth.user.role === 'tenant' ? [{ name: 'Billing', href: route('tenant.finance'), section: 'billing' }] : []),
    ];

    return (
        <div className="min-h-screen bg-white text-neutral-900 font-sans selection:bg-emerald-800 selection:text-white">
            {/* Professional Forest Green Navbar */}
            <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
                scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-4' : 'bg-white/95 backdrop-blur-sm py-6'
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
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.section || url === link.href || (url === '/' && link.href === '#home');
                            
                            return (
                                <Link 
                                    key={link.name} 
                                    href={link.href} 
                                    className={`text-[11px] font-black uppercase tracking-widest transition-all relative group ${
                                        isActive ? 'text-[#064E3B]' : 'text-neutral-400 hover:text-[#064E3B]'
                                    }`}
                                >
                                    {link.name}
                                    <span className={`absolute -bottom-2 left-0 h-1 bg-emerald-500 rounded-full transition-all duration-500 ${
                                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                                    }`}></span>
                                </Link>
                            );
                        })}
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
                        <p className="text-sm font-medium opacity-80 leading-relaxed">Exclusive residence with premium facilities for the productive generation. Your comfort is our priority.</p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[10px]">Quick Access</h4>
                        <ul className="space-y-4 text-sm font-bold uppercase tracking-wider text-[11px]">
                            <li><Link href={route('tenant.catalog')} className="hover:text-emerald-400 transition">Room Catalog</Link></li>
                            <li><Link href={auth?.user ? route('tenant.helpdesk') : route('login')} className="hover:text-emerald-400 transition">Support Center</Link></li>
                            <li><Link href={window.location.pathname === '/' ? '#about' : route('about')} className="hover:text-emerald-400 transition">About Us</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[10px]">Contact</h4>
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
                        <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[10px]">Location</h4>
                        <p className="text-sm italic">Jl. Exclusive No. 1, South Jakarta, Indonesia</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
