import MainLayout from '@/Layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ unit = {} }) {
    // Sample data if empty
    const displayUnit = {
        number: '204',
        type: 'Tipe Mawar',
        status: 'Occupied',
        period_start: '2026-04-01',
        period_end: '2026-10-01',
        features: ['Smart TV', 'Private Bathroom', 'King Size Bed', 'AC', 'Wi-Fi']
    };

    return (
        <MainLayout>
            <Head title="Unit Information - Griyastay" />
            <div className="pt-32 pb-24 px-6 lg:px-20 bg-[#FDFCFB] min-h-screen">
                <div className="max-w-5xl mx-auto">
                    <div className="mb-16">
                        <span className="text-emerald-600 font-bold tracking-[0.4em] text-[10px] uppercase mb-4 block italic">Residency Details</span>
                        <h1 className="text-5xl lg:text-7xl font-black text-[#2D241E] leading-none font-serif italic tracking-tighter">My <br/><span className="text-emerald-600 not-italic">Haven.</span></h1>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12">
                        <div className="bg-[#2D241E] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
                           <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-[100px]"></div>
                           <div className="relative z-10">
                               <div className="mb-12">
                                   <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-2">Unit Number</p>
                                   <p className="text-6xl font-black italic font-serif leading-none">{displayUnit.number}</p>
                               </div>
                               <div className="grid grid-cols-2 gap-8 pt-10 border-t border-white/5">
                                    <div>
                                        <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] mb-2">Suite Type</p>
                                        <p className="text-lg font-bold">{displayUnit.type}</p>
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] mb-2">Residency Status</p>
                                        <p className="text-lg font-bold text-emerald-400">{displayUnit.status}</p>
                                    </div>
                               </div>
                           </div>
                        </div>

                        <div className="bg-white rounded-[3.5rem] p-12 border border-[#F5F2F0] shadow-2xl shadow-[#F5F2F0]/40 space-y-10">
                            <div>
                                <h4 className="text-[10px] font-black text-[#8C837D] uppercase tracking-widest mb-6 block">Rental Period</h4>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-[9px] font-black text-[#E5E1DE] uppercase mb-1">Start Date</p>
                                        <p className="font-bold text-[#2D241E]">{displayUnit.period_start}</p>
                                    </div>
                                    <div className="h-[1px] flex-1 mx-6 bg-[#F5F2F0]"></div>
                                    <div className="text-right">
                                        <p className="text-[9px] font-black text-[#E5E1DE] uppercase mb-1">End Date</p>
                                        <p className="font-bold text-[#2D241E]">{displayUnit.period_end}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div>
                                <h4 className="text-[10px] font-black text-[#8C837D] uppercase tracking-widest mb-6 block">Unit Amenities</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    {displayUnit.features.map((feat, i) => (
                                        <div key={i} className="flex items-center gap-3 text-[10px] font-black text-[#2D241E] uppercase tracking-widest">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                            {feat}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-6">
                                <button className="w-full py-5 bg-[#FDFCFB] border border-[#F5F2F0] rounded-2xl font-black text-[9px] uppercase tracking-widest hover:bg-emerald-50 hover:text-emerald-600 transition-all">Download Rental Agreement</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
