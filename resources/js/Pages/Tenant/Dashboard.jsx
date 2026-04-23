import MainLayout from '@/Layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo';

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

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        
                        {/* Compact Action Card: Support (Service Tickets) */}
                        <div className="bg-[#2D241E] rounded-[2.5rem] p-10 text-white shadow-xl relative overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                           <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-600/5 rounded-full blur-[80px]"></div>
                           <div className="relative z-10 flex flex-col h-full">
                               <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:bg-emerald-600 transition-colors">
                                   <svg className="w-6 h-6 text-emerald-500 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>
                               </div>
                               <h3 className="text-xl font-black mb-3 italic font-serif tracking-tight">Support Center</h3>
                               <p className="text-white/30 mb-8 font-medium italic text-[11px] leading-relaxed flex-1">Report technical issues or facility complaints directly from your mobile device.</p>
                               <Link href={route('tenant.helpdesk')} className="bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-xl text-[8px] uppercase tracking-[0.3em] text-center transition-all shadow-lg active:scale-95">Submit Report</Link>
                           </div>
                        </div>

                        {/* Compact Action Card: Finance (Billing Verification) */}
                        <div className="bg-white rounded-[2.5rem] p-10 shadow-lg shadow-[#F5F2F0] border border-[#F5F2F0] relative overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                            <div className="relative z-10 flex flex-col h-full">
                               <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-8 border border-emerald-100 group-hover:bg-[#2D241E] transition-colors">
                                   <svg className="w-6 h-6 text-emerald-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                               </div>
                               <h3 className="text-xl font-black mb-3 italic font-serif text-[#2D241E] tracking-tight">Billing & Finance</h3>
                               <p className="text-[#8C837D] mb-8 font-medium italic text-[11px] leading-relaxed flex-1">Monitor monthly payment status and upload transfer proofs for instant verification.</p>
                               <Link href={route('tenant.finance')} className="bg-[#2D241E] hover:bg-emerald-600 text-white font-black py-4 rounded-xl text-[8px] uppercase tracking-[0.3em] text-center transition-all shadow-lg active:scale-95">Check Bills</Link>
                           </div>
                        </div>

                        {/* Compact Action Card: Unit */}
                        <div className="bg-white rounded-[2.5rem] p-10 shadow-lg shadow-[#F5F2F0] border border-[#F5F2F0] relative overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                           <div className="relative z-10 flex flex-col h-full">
                               <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-8 border border-emerald-100 group-hover:bg-[#2D241E] transition-colors">
                                   <svg className="w-6 h-6 text-emerald-500 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                               </div>
                               <h3 className="text-xl font-black mb-3 italic font-serif text-[#2D241E] tracking-tight">Unit Overview</h3>
                               <p className="text-[#8C837D] mb-8 font-medium italic text-[11px] leading-relaxed flex-1">View your room facility details and check your active rental period status.</p>
                               <Link href={route('tenant.unit_info')} className="bg-[#2D241E] hover:bg-emerald-600 text-white font-black py-4 rounded-xl text-[8px] uppercase tracking-[0.3em] text-center transition-all shadow-lg active:scale-95">Residence Info</Link>
                           </div>
                        </div>

                    </div>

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



