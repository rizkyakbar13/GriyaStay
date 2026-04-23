import MainLayout from '@/Layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo';

import DashboardCards from './Partials/DashboardCards';

export default function Dashboard({ auth }) {
    return (
        <MainLayout auth={auth}>
            <Head title="Resident Console - Griyastay" />

            <div className="pt-32 pb-24 px-6 lg:px-20 bg-[#FDFCFB] min-h-screen">
                <div className="max-w-6xl mx-auto">
                    
                    {/* Compact Artistic Header */}
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 border-b border-[#F5F2F0] pb-10">
                        <div className="flex items-center gap-6">
                            <div className="w-14 h-14 bg-emerald-600 rounded-[1.25rem] flex items-center justify-center shadow-xl shadow-emerald-100">
                                <ApplicationLogo className="w-8 h-8 text-white" />
                            </div>
                            <div className="relative">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="w-10 h-[1px] bg-emerald-600"></span>
                                    <span className="text-emerald-600 font-bold tracking-[0.4em] text-[8px] uppercase">Resident Portal</span>
                                </div>
                                <h1 className="text-4xl lg:text-5xl font-black text-[#2D241E] leading-none font-serif italic tracking-tighter">Welcome back, <br/><span className="text-emerald-600 not-italic">{auth.user.name.split(' ')[0]}.</span></h1>
                            </div>
                        </div>
                        <div className="hidden md:block">
                            <div className="bg-white px-6 py-4 rounded-2xl border border-[#F5F2F0] shadow-sm flex items-center gap-4">
                                <div className="text-right">
                                    <p className="text-[7px] font-black text-[#8C837D] uppercase tracking-widest mb-1">Assigned Unit</p>
                                    <p className="text-[#2D241E] font-bold text-[11px] tracking-widest uppercase">Suite 204 • Active</p>
                                </div>
                                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    <DashboardCards />

                    {/* Compact Information Area */}
                    <div className="mt-20 py-12 px-10 bg-white rounded-[2.5rem] border border-[#F5F2F0] shadow-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
                         <div className="absolute top-0 right-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#2D241E 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
                         <div className="flex items-center gap-6 relative z-10">
                            <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path></svg>
                            </div>
                            <div>
                                <h4 className="text-sm font-black text-[#2D241E] italic font-serif">Management Note</h4>
                                <p className="text-[10px] text-[#8C837D] font-medium leading-relaxed mt-1 italic">Routine facility inspection scheduled for May 15th. Please ensure technical access is available.</p>
                            </div>
                         </div>
                         <button className="bg-[#FDFCFB] border border-[#F5F2F0] px-8 py-3 rounded-xl text-[7px] font-black uppercase tracking-widest hover:bg-emerald-50 hover:text-emerald-600 transition-all relative z-10">Mark as Read</button>
                    </div>

                    <div className="mt-24 text-center opacity-30">
                        <p className="text-[8px] font-black uppercase tracking-[0.4em]">Griyastay Exclusive • Resident Console v2.1</p>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}



