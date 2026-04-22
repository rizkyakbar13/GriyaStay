import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ auth }) {
    const analytics = {
        monthlyRevenue: 125500000,
        maintenanceCost: 15200000,
        occupancyRate: 88,
        totalRooms: 40,
        occupiedRooms: 35,
        availableRooms: 5,
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
        revenueData: [90, 110, 105, 130, 120, 125] // in millions
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <AdminLayout>
            <Head title="Admin Dashboard - Griyastay" />

            <div className="space-y-10 font-sans">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black text-[#2D241E] tracking-tight font-outfit">
                            Operational <span className="text-emerald-600 italic font-serif">Overview</span>
                        </h1>
                        <p className="text-sm text-[#8C837D] font-medium tracking-wide">Welcome back, {auth.user.name}. Here's what's happening today.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="px-5 py-2.5 bg-white border border-[#F5F2F0] rounded-xl text-xs font-bold text-[#2D241E] hover:bg-neutral-50 transition-all shadow-sm">
                            Export Report
                        </button>
                        <button className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20">
                            + New Entry
                        </button>
                    </div>
                </div>

                {/* Primary Stats Grid */}
                <div className="grid lg:grid-cols-3 gap-8">
                    
                    {/* Revenue Card (Main Focus) */}
                    <div className="lg:col-span-2 bg-[#064E3B] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
                        {/* Decorative Background Element */}
                        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-400/10 rounded-full blur-[100px] -mr-32 -mt-32 group-hover:bg-emerald-400/20 transition-all duration-1000"></div>
                        
                        <div className="relative z-10 flex flex-col justify-between h-full min-h-[450px]">
                            <div className="flex justify-between items-start">
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-400/60">Income Projection</p>
                                    <h2 className="text-6xl font-black tracking-tighter font-outfit">{formatPrice(analytics.monthlyRevenue)}</h2>
                                    <div className="flex items-center gap-2 text-emerald-400">
                                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest">+12.5% Growth Trend</span>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/5 backdrop-blur-3xl rounded-3xl border border-white/10 shadow-2xl">
                                    <svg className="w-7 h-7 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>
                            </div>

                            {/* PREMIUM SVG AREA CHART */}
                            <div className="mt-16 relative">
                                <svg className="w-full h-48 overflow-visible" viewBox="0 0 600 100" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#34D399" stopOpacity="0.4" />
                                            <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    {/* Area Fill */}
                                    <path 
                                        d="M 0 80 Q 60 70, 120 75 T 240 60 T 360 40 T 480 50 T 600 30 V 100 H 0 Z" 
                                        fill="url(#chartGradient)"
                                        className="animate-in fade-in slide-in-from-bottom-4 duration-1000"
                                    />
                                    {/* Line */}
                                    <path 
                                        d="M 0 80 Q 60 70, 120 75 T 240 60 T 360 40 T 480 50 T 600 30" 
                                        fill="none" 
                                        stroke="#34D399" 
                                        strokeWidth="3" 
                                        strokeLinecap="round"
                                        className="drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]"
                                    />
                                    {/* Data Points */}
                                    {[0, 120, 240, 360, 480, 600].map((x, i) => (
                                        <circle key={i} cx={x} cy={i === 0 ? 80 : i === 1 ? 75 : i === 2 ? 60 : i === 3 ? 40 : i === 4 ? 50 : 30} r="4" fill="#34D399" className="hover:r-6 transition-all cursor-pointer" />
                                    ))}
                                </svg>
                                <div className="flex justify-between mt-6 px-2">
                                    {analytics.labels.map((label, i) => (
                                        <span key={i} className="text-[10px] font-black text-emerald-400/40 uppercase tracking-[0.2em]">{label}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Secondary Stats Column */}
                    <div className="space-y-8 flex flex-col justify-between">
                        {/* Occupancy Card (Circular Progress) */}
                        <div className="bg-white rounded-[3.5rem] p-10 border border-[#F5F2F0] shadow-xl hover:shadow-2xl hover:border-emerald-100 transition-all group flex flex-col items-center text-center">
                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#8C837D] mb-8">Occupancy Index</p>
                            
                            <div className="relative w-40 h-40 mb-8">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-neutral-50" />
                                    <circle 
                                        cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" 
                                        strokeDasharray={440}
                                        strokeDashoffset={440 - (440 * analytics.occupancyRate) / 100}
                                        strokeLinecap="round"
                                        className="text-emerald-500 transition-all duration-1000 ease-out" 
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-4xl font-black text-[#2D241E] font-outfit leading-none">{analytics.occupancyRate}%</span>
                                    <span className="text-[8px] font-black text-emerald-600 uppercase tracking-widest mt-1">Live</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-8 w-full">
                                <div className="text-center">
                                    <p className="text-lg font-black text-[#2D241E] font-outfit">{analytics.occupiedRooms}</p>
                                    <p className="text-[8px] font-bold text-[#8C837D] uppercase tracking-widest">Occupied</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-lg font-black text-[#2D241E] font-outfit">{analytics.availableRooms}</p>
                                    <p className="text-[8px] font-bold text-[#8C837D] uppercase tracking-widest">Available</p>
                                </div>
                            </div>
                        </div>

                        {/* Maintenance Cost Card */}
                        <div className="bg-[#FDFCFB] rounded-[3.5rem] p-10 border border-[#F5F2F0] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
                            <div className="relative z-10 flex justify-between items-center mb-6">
                                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#8C837D]">Op-Ex Costs</p>
                                <div className="w-10 h-10 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 shadow-sm">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                                </div>
                            </div>
                            <h3 className="text-4xl font-black text-[#2D241E] tracking-tighter font-outfit mb-2">{formatPrice(analytics.maintenanceCost)}</h3>
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                                <p className="text-[9px] text-red-500 font-black uppercase tracking-widest">Action Required</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Action & Notification Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'Pending Verification', count: 4, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'text-amber-600', bg: 'bg-amber-50', link: route('admin.finance') },
                        { label: 'Active Tickets', count: 2, icon: 'M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z', color: 'text-red-600', bg: 'bg-red-50', link: route('admin.helpdesk') },
                        { label: 'Verified Tenants', count: 35, icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', color: 'text-blue-600', bg: 'bg-blue-50', link: '#' },
                        { label: 'System Health', count: '99.8%', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', color: 'text-emerald-600', bg: 'bg-emerald-50', link: '#' },
                    ].map((item, i) => (
                        <Link 
                            key={i} 
                            href={item.link}
                            className="bg-white p-6 rounded-3xl border border-[#F5F2F0] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className={`w-12 h-12 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path>
                                    </svg>
                                </div>
                                <div className="p-1.5 bg-neutral-50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                    <svg className="w-4 h-4 text-[#8C837D]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                                </div>
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8C837D] mb-1">{item.label}</p>
                            <p className="text-3xl font-black text-[#2D241E] font-outfit">{item.count}</p>
                        </Link>
                    ))}
                </div>

                {/* Recent Activity / Secondary Info Section */}
                <div className="bg-white rounded-[3rem] p-10 border border-[#F5F2F0] shadow-sm">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-xl font-black text-[#2D241E] font-outfit">Recent Activity</h3>
                        <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-700">View All Transaction History</Link>
                    </div>
                    <div className="space-y-6">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex items-center justify-between py-4 border-b border-[#F5F2F0] last:border-0 hover:bg-neutral-50/50 transition-colors px-2 rounded-xl">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-neutral-100 rounded-full flex items-center justify-center font-black text-[10px] text-[#2D241E]">
                                        TX
                                    </div>
                                    <div>
                                        <p className="text-sm font-black text-[#2D241E]">Payment Verified - Room 204</p>
                                        <p className="text-[10px] text-[#8C837D] font-bold uppercase tracking-widest">2 hours ago</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-black text-emerald-600">+Rp 2.500.000</p>
                                    <p className="text-[9px] text-[#8C837D] font-bold uppercase tracking-widest">Successful</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

