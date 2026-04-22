import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AdminLayout({ children }) {
    const { auth } = usePage().props;
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const menuItems = [
        { name: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6', route: 'dashboard' },
        { name: 'Finance', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', route: 'admin.finance' },
        { name: 'Rooms', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4', route: 'admin.rooms' },
        { name: 'Helpdesk', icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z', route: 'admin.helpdesk' },
    ];

    return (
        <div className="min-h-screen bg-[#FDFCFB] flex">
            
            {/* Sidebar with Deep Espresso/Brown tone */}
            <aside className={`fixed inset-y-0 left-0 z-50 bg-[#2D241E] text-white transition-all duration-500 overflow-hidden shadow-2xl ${isSidebarOpen ? 'w-72' : 'w-24'}`}>
                <div className="flex flex-col h-full">
                    
                    {/* Logo Area */}
                    <div className="p-8 mb-10">
                        <Link href="/" className="flex items-center space-x-3 group">
                            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shrink-0 group-hover:rotate-12 transition-transform shadow-lg shadow-emerald-600/20">
                                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.83l5 5V18h-2v-6H9v6H7v-7.17l5-5z"/></svg>
                            </div>
                            {isSidebarOpen && (
                                <span className="text-xl font-black tracking-tighter whitespace-nowrap anim-fade-in font-serif text-white">Griya<span className="text-emerald-400 font-sans italic">stay</span></span>
                            )}
                        </Link>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 space-y-2">
                        {menuItems.map((item, index) => (
                            <Link 
                                key={index} 
                                href={route(item.route)} 
                                className={`flex items-center space-x-4 px-4 py-4 rounded-2xl transition-all duration-300 group hover:bg-emerald-600/10 ${route().current(item.route) ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-600/20' : 'text-[#8C837D] hover:text-emerald-400'}`}
                            >
                                <svg className={`w-6 h-6 shrink-0 ${route().current(item.route) ? 'text-white' : 'group-hover:text-emerald-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path>
                                </svg>
                                {isSidebarOpen && <span className="font-bold text-sm tracking-wide anim-fade-in">{item.name}</span>}
                            </Link>
                        ))}
                    </nav>

                    {/* Footer / User Area */}
                    <div className="p-6">
                        <div className={`bg-[#2D241E] rounded-3xl p-4 flex items-center transition-all ${isSidebarOpen ? 'space-x-4' : 'justify-center'}`}>
                            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 font-black shrink-0">
                                {auth.user.name.charAt(0)}
                            </div>
                            {isSidebarOpen && (
                                <div className="flex-1 overflow-hidden anim-fade-in">
                                    <p className="text-xs font-black truncate">{auth.user.name}</p>
                                    <p className="text-[10px] text-[#8C837D] font-bold uppercase tracking-widest">Admin Site</p>
                                </div>
                            )}
                        </div>
                        <Link 
                            href={route('logout')} 
                            method="post" 
                            as="button"
                            className="w-full mt-4 flex items-center justify-center space-x-2 py-4 rounded-2xl bg-[#2D241E] hover:bg-red-500/10 hover:text-red-500 transition-all text-[#8C837D]"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                            {isSidebarOpen && <span className="text-xs font-black uppercase tracking-widest anim-fade-in">Logout</span>}
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className={`flex-1 transition-all duration-500 ${isSidebarOpen ? 'ml-72' : 'ml-24'}`}>
                {/* Topbar (Minimalist) */}
                <header className="h-20 flex items-center justify-between px-10 bg-white/50 backdrop-blur-md sticky top-0 z-40 border-b border-[#F5F2F0]">
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-3 bg-white rounded-xl shadow-sm border border-[#F5F2F0] hover:border-emerald-500 transition-colors">
                        <svg className="w-5 h-5 text-[#8C837D]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                    </button>
                    <div className="flex items-center space-x-6">
                        <div className="relative group">
                             <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                             <svg className="w-6 h-6 text-[#8C837D] cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                        </div>
                        <div className="h-8 w-[1px] bg-[#F5F2F0]"></div>
                        <span className="text-[10px] font-black text-[#8C837D] uppercase tracking-[0.2em]">{new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                    </div>
                </header>

                <div className="p-10">
                    {children}
                </div>
            </main>
        </div>
    );
}
