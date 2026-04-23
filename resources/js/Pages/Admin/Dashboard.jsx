import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import NewEntryModal from './Partials/NewEntryModal';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export default function Dashboard({ auth }) {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [exporting, setExporting] = useState(false);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await fetch(route('admin.dashboard.stats'));
            const data = await response.json();
            setStats(data);
        } catch (error) {
            console.error('Failed to fetch dashboard stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price || 0);
    };

    const handleExportPDF = () => {
        if (!stats) return;
        setExporting(true);

        setTimeout(() => {
            const doc = new jsPDF();
            const date = new Date();
            const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            const currentMonth = monthNames[date.getMonth()];
            const currentYear = date.getFullYear();

            // Header
            doc.setFontSize(22);
            doc.setTextColor(6, 78, 59); // Emerald 900
            doc.text("Griyastay Operational Summary", 14, 22);
            
            doc.setFontSize(10);
            doc.setTextColor(140, 131, 125);
            doc.text(`Period: ${currentMonth} ${currentYear}`, 14, 30);
            doc.text(`Printed on: ${date.toLocaleString('en-US')}`, 14, 35);

            // Metrics Table
            doc.autoTable({
                startY: 45,
                head: [['Operational Metric', 'Statistical Value']],
                body: [
                    ['Income Projection', formatPrice(stats.metrics.income_projection)],
                    ['Occupancy Index', `${stats.metrics.occupancy_index}% (${stats.room_stats.occupied}/${stats.room_stats.total} Units)`],
                    ['Operational Expenses', formatPrice(stats.metrics.op_ex_cost)],
                    ['Total Complaints', `${stats.tickets.pending + stats.tickets.active + stats.tickets.resolved} Tickets`],
                    ['System Status', stats.metrics.system_health],
                ],
                theme: 'striped',
                headStyles: { fillColor: [6, 78, 59] },
            });

            // Recent Activity Table
            doc.setFontSize(14);
            doc.setTextColor(45, 36, 30);
            doc.text("Recent Activity Log", 14, doc.lastAutoTable.finalY + 15);

            const activityBody = stats.recent_activity.map(item => [
                item.date,
                item.user,
                item.type,
                formatPrice(item.amount),
                item.status
            ]);

            doc.autoTable({
                startY: doc.lastAutoTable.finalY + 20,
                head: [['Timestamp', 'User', 'Activity', 'Amount', 'Status']],
                body: activityBody,
                theme: 'grid',
                headStyles: { fillColor: [52, 211, 153] }, // Emerald 400
            });

            doc.save(`Griyastay_Summary_${currentMonth}_${currentYear}.pdf`);
            setExporting(false);
        }, 800);
    };

    if (loading) {
        return (
            <AdminLayout>
                <div className="min-h-[60vh] flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <Head title="Admin Dashboard - Griyastay" />

            <div className="space-y-10 font-sans animate-in fade-in duration-1000">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black text-[#2D241E] tracking-tight font-outfit">
                            Operational <span className="text-emerald-600 italic font-serif">Overview</span>
                        </h1>
                        <p className="text-sm text-[#8C837D] font-medium tracking-wide">Welcome back, {auth.user.name}. Data updated {new Date().toLocaleTimeString()}.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={handleExportPDF}
                            disabled={exporting}
                            className="px-5 py-2.5 bg-white border border-[#F5F2F0] rounded-xl text-xs font-bold text-[#2D241E] hover:bg-neutral-50 transition-all shadow-sm flex items-center gap-2 disabled:opacity-50"
                        >
                            {exporting ? (
                                <>
                                    <div className="w-3 h-3 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                                    Exporting...
                                </>
                            ) : (
                                <>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                                    Export Report
                                </>
                            )}
                        </button>
                        <button 
                            onClick={() => setIsModalOpen(true)}
                            className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20"
                        >
                            + New Entry
                        </button>
                    </div>
                </div>

                {/* Primary Stats Grid */}
                <div className="grid lg:grid-cols-3 gap-8">
                    
                    {/* Revenue Card (Income Projection) */}
                    <div className="lg:col-span-2 bg-[#064E3B] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-400/10 rounded-full blur-[100px] -mr-32 -mt-32 group-hover:bg-emerald-400/20 transition-all duration-1000"></div>
                        
                        <div className="relative z-10 flex flex-col justify-between h-full min-h-[400px]">
                            <div className="flex justify-between items-start">
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-400/60">Income Projection (Monthly)</p>
                                    <h2 className="text-6xl font-black tracking-tighter font-outfit">{formatPrice(stats?.metrics.income_projection)}</h2>
                                    <div className="flex items-center gap-2 text-emerald-400">
                                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest">Real-time Verified Payments</span>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/5 backdrop-blur-3xl rounded-3xl border border-white/10 shadow-2xl">
                                    <svg className="w-7 h-7 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>
                            </div>

                            <div className="mt-16">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400/40 mb-4">Occupancy Index Overview</p>
                                <div className="w-full bg-white/10 h-4 rounded-full overflow-hidden">
                                    <div 
                                        className="bg-emerald-400 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(52,211,153,0.5)]" 
                                        style={{ width: `${stats?.metrics.occupancy_index}%` }}
                                    ></div>
                                </div>
                                <div className="flex justify-between mt-4">
                                    <span className="text-[10px] font-black text-emerald-400/60 uppercase tracking-widest">{stats?.room_stats.occupied} Units Occupied</span>
                                    <span className="text-[10px] font-black text-emerald-400/60 uppercase tracking-widest">{stats?.room_stats.total} Total Units</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Secondary Stats Column */}
                    <div className="space-y-8 flex flex-col">
                        {/* Circular Progress Occupancy */}
                        <div className="bg-white rounded-[3.5rem] p-10 border border-[#F5F2F0] shadow-xl hover:shadow-2xl hover:border-emerald-100 transition-all group flex flex-col items-center text-center flex-1">
                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#8C837D] mb-8">Capacity Index</p>
                            <div className="relative w-40 h-40 mb-8">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-neutral-50" />
                                    <circle 
                                        cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" 
                                        strokeDasharray={440}
                                        strokeDashoffset={440 - (440 * (stats?.metrics.occupancy_index || 0)) / 100}
                                        strokeLinecap="round"
                                        className="text-emerald-500 transition-all duration-1000 ease-out" 
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-4xl font-black text-[#2D241E] font-outfit leading-none">{stats?.metrics.occupancy_index}%</span>
                                    <span className="text-[8px] font-black text-emerald-600 uppercase tracking-widest mt-1">Fullness</span>
                                </div>
                            </div>
                            <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest italic">Live Occupancy Status</p>
                        </div>

                        {/* Op-Ex Costs Card */}
                        <div className="bg-[#FDFCFB] rounded-[3.5rem] p-10 border border-[#F5F2F0] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
                            <div className="relative z-10 flex justify-between items-center mb-6">
                                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#8C837D]">Op-Ex Costs</p>
                                <div className="w-10 h-10 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 shadow-sm">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                                </div>
                            </div>
                            <h3 className="text-4xl font-black text-[#2D241E] tracking-tighter font-outfit mb-2">{formatPrice(stats?.metrics.op_ex_cost)}</h3>
                            <div className="flex items-center gap-2">
                                <div className={`w-1.5 h-1.5 rounded-full ${stats?.metrics.op_ex_cost > 0 ? 'bg-amber-500' : 'bg-emerald-500'}`}></div>
                                <p className={`text-[9px] font-black uppercase tracking-widest ${stats?.metrics.op_ex_cost > 0 ? 'text-amber-500' : 'text-emerald-500'}`}>
                                    {stats?.metrics.op_ex_cost > 0 ? 'Current Monthly Spend' : 'No Expenses Recorded'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Action & Notification Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'Pending Ticket', count: stats?.tickets.pending, icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', color: 'text-amber-600', bg: 'bg-amber-50', link: route('admin.helpdesk') },
                        { label: 'Active Ticket', count: stats?.tickets.active, icon: 'M13 10V3L4 14h7v7l9-11h-7z', color: 'text-blue-600', bg: 'bg-blue-50', link: route('admin.helpdesk') },
                        { label: 'Resolved Ticket', count: stats?.tickets.resolved, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'text-emerald-600', bg: 'bg-emerald-50', link: route('admin.helpdesk') },
                        { label: 'System Health', count: stats?.metrics.system_health, icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', color: 'text-indigo-600', bg: 'bg-indigo-50', link: '#' },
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
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8C837D] mb-1">{item.label}</p>
                            <p className="text-3xl font-black text-[#2D241E] font-outfit">{item.count}</p>
                        </Link>
                    ))}
                </div>

                {/* Recent Activity Table */}
                <div className="bg-white rounded-[3rem] p-10 border border-[#F5F2F0] shadow-sm">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-xl font-black text-[#2D241E] font-outfit">Recent Activity</h3>
                        <Link href={route('admin.finance')} className="text-[10px] font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-700">View All Transaction History</Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <tbody className="divide-y divide-neutral-50">
                                {stats?.recent_activity.map((item) => (
                                    <tr key={item.id} className="group hover:bg-neutral-50 transition-colors">
                                        <td className="py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center font-black text-[10px] text-emerald-600">
                                                    {item.type.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-[#2D241E]">{item.user}</p>
                                                    <p className="text-[10px] text-[#8C837D] font-bold uppercase tracking-widest">{item.type} • {item.date}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-6 text-right">
                                            <p className="text-sm font-black text-emerald-600">+{formatPrice(item.amount)}</p>
                                            <p className="text-[9px] text-[#8C837D] font-bold uppercase tracking-widest">{item.status}</p>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <NewEntryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onSuccess={fetchStats}
            />
        </AdminLayout>
    );
}

