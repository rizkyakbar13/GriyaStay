import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function AdminHelpdesk({ auth, tickets }) {
    const [updatingId, setUpdatingId] = useState(null);
    const { data, setData, post, processing } = useForm({
        status: '',
        admin_response: ''
    });

    const handleUpdateClick = (ticket) => {
        setUpdatingId(ticket.id);
        setData({
            status: ticket.status,
            admin_response: ticket.admin_response || ''
        });
    };

    const submitUpdate = (e) => {
        e.preventDefault();
        post(route('admin.helpdesk.status', updatingId), {
            onSuccess: () => {
                setUpdatingId(null);
                // Trigger notification logic here if needed
                const ticket = tickets.find(t => t.id === updatingId);
                console.log('Notifying tenant of update:', ticket?.user?.phone);
            }
        });
    };

    return (
        <AdminLayout>
            <Head title="Service Tickets Management - Griyastay" />

            <div className="pb-24">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
                                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Maintenance Center</span>
                            </div>
                            <h1 className="text-5xl font-black text-[#064E3B] tracking-tight italic font-outfit">Service <span className="text-emerald-500 not-italic font-serif">Tickets</span></h1>
                            <p className="text-neutral-400 font-medium max-w-md leading-relaxed whitespace-nowrap italic">Monitor and manage tenant facility complaint tickets in real-time.</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-[#064E3B]/5 border border-neutral-100 text-center flex-1 min-w-[150px]">
                                <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-1">Active</p>
                                <p className="text-3xl font-black text-[#064E3B] font-outfit">{tickets.filter(t => t.status !== 'resolved').length}</p>
                            </div>
                            <div className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-[#064E3B]/5 border border-neutral-100 text-center flex-1 min-w-[150px]">
                                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">Resolved</p>
                                <p className="text-3xl font-black text-[#064E3B] font-outfit">{tickets.filter(t => t.status === 'resolved').length}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-[3.5rem] shadow-2xl shadow-[#064E3B]/5 border border-neutral-100 overflow-hidden">
                        <div className="p-10 border-b border-neutral-50 flex justify-between items-center bg-white/50 backdrop-blur-md sticky top-0 z-10">
                            <h3 className="text-xl font-black text-[#064E3B] flex items-center gap-4 font-outfit uppercase tracking-tighter">
                                <div className="w-2 h-8 bg-emerald-600 rounded-full"></div>
                                Incoming Tickets
                            </h3>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-neutral-50/50">
                                        <th className="p-10 pb-6 text-[10px] font-black text-neutral-400 uppercase tracking-widest leading-none">Sender / Unit</th>
                                        <th className="p-10 pb-6 text-[10px] font-black text-neutral-400 uppercase tracking-widest leading-none">Complaint Subject</th>
                                        <th className="p-10 pb-6 text-[10px] font-black text-neutral-400 uppercase tracking-widest leading-none text-center">Status</th>
                                        <th className="p-10 pb-6 text-[10px] font-black text-neutral-400 uppercase tracking-widest leading-none text-center">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-50">
                                    {tickets.length > 0 ? (
                                        tickets.map((ticket) => (
                                            <tr key={ticket.id} className="group hover:bg-neutral-50/30 transition-all duration-500">
                                            <td className="p-10">
                                                <p className="text-xl font-black text-[#064E3B] group-hover:translate-x-1 transition-transform duration-500">{ticket.user?.name || 'Unknown'}</p>
                                                <p className="text-[10px] font-black text-neutral-300 uppercase tracking-widest mt-1 italic">{ticket.room_number || 'No Unit'} • {new Date(ticket.created_at).toLocaleDateString()}</p>
                                            </td>
                                            <td className="p-10">
                                                <div className="space-y-1">
                                                    <p className="text-sm font-bold text-neutral-600 leading-relaxed max-w-xs">{ticket.title}</p>
                                                    <p className="text-[10px] text-neutral-400 line-clamp-1 italic">"{ticket.description}"</p>
                                                </div>
                                            </td>
                                                <td className="p-10 text-center">
                                                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border-2 ${
                                                        ticket.status === 'resolved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                        ticket.status === 'in_progress' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                                        'bg-red-50 text-red-600 border-red-100'
                                                    }`}>
                                                        {ticket.status}
                                                    </span>
                                                </td>
                                                <td className="p-10">
                                                    <div className="flex items-center justify-center gap-3">
                                                        <button 
                                                            onClick={() => handleUpdateClick(ticket)}
                                                            className="px-6 py-2.5 rounded-xl bg-[#064E3B] text-white hover:bg-emerald-800 transition shadow-lg text-[9px] font-black uppercase tracking-widest"
                                                        >
                                                            Update
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="p-20 text-center">
                                                <div className="flex flex-col items-center opacity-20">
                                                    <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
                                                    <p className="text-[10px] font-black uppercase tracking-[0.5em]">No Service Tickets in Database</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Update Status Modal */}
                    {updatingId && (
                        <div className="fixed inset-0 bg-[#064E3B]/20 backdrop-blur-md z-50 flex items-center justify-center p-6">
                            <div className="bg-white w-full max-w-lg rounded-[3rem] p-12 shadow-2xl animate-in zoom-in-95 duration-300 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -mr-16 -mt-16 -z-10"></div>
                                
                                <h3 className="text-3xl font-black text-[#064E3B] mb-4 tracking-tighter uppercase">Update Ticket #{updatingId}</h3>
                                <p className="text-neutral-400 text-sm mb-10 font-medium leading-relaxed italic">Change the operational status and provide a response to the tenant.</p>
                                
                                <form onSubmit={submitUpdate} className="space-y-8">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Progress Status</label>
                                        <div className="grid grid-cols-3 gap-4">
                                            {['pending', 'in_progress', 'resolved'].map((s) => (
                                                <button 
                                                    key={s}
                                                    type="button"
                                                    onClick={() => setData('status', s)}
                                                    className={`py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest border-2 transition-all ${data.status === s ? 'bg-[#064E3B] text-white border-[#064E3B] shadow-xl' : 'bg-neutral-50 text-neutral-400 border-neutral-100 hover:bg-neutral-100'}`}
                                                >
                                                    {s.replace('_', ' ')}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Admin Response (Info to Tenant)</label>
                                        <textarea 
                                            className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-600 outline-none text-sm font-bold min-h-[140px] transition-all"
                                            placeholder="Provide progress explanation or solution..."
                                            value={data.admin_response}
                                            onChange={e => setData('admin_response', e.target.value)}
                                        />
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        <button type="button" onClick={() => setUpdatingId(null)} className="flex-1 py-5 bg-neutral-50 text-neutral-400 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-neutral-100">Cancel</button>
                                        <button type="submit" disabled={processing} className="flex-[2] py-5 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-700 shadow-xl shadow-emerald-950/20">Update & Notify Tenant</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </AdminLayout>
    );
}
