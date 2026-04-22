import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

export default function AdminHelpdesk({ auth, tickets }) {

    return (
        <AdminLayout>
            <Head title="Manajemen Keluhan - Griyastay" />

            <div className="pb-24">
                <div className="max-w-7xl mx-auto">
                    
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
                                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Maintenance Center</span>
                            </div>
                            <h1 className="text-5xl font-black text-[#2D241E] tracking-tight italic">Service <span className="text-emerald-600 not-italic">Tickets</span></h1>
                            <p className="text-[#8C837D] font-medium max-w-md leading-relaxed whitespace-nowrap">Pantau dan kelola tiket keluhan fasilitas penghuni.</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-white p-6 rounded-[2rem] shadow-xl shadow-[#F5F2F0]/60 border border-[#F5F2F0] text-center flex-1 min-w-[150px]">
                                <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-1">Pending</p>
                                <p className="text-2xl font-black text-[#2D241E]">1</p>
                            </div>
                            <div className="bg-white p-6 rounded-[2rem] shadow-xl shadow-[#F5F2F0]/60 border border-[#F5F2F0] text-center flex-1 min-w-[150px]">
                                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">Resolved</p>
                                <p className="text-2xl font-black text-[#2D241E]">12</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-[3rem] shadow-2xl shadow-[#F5F2F0]/60 border border-[#F5F2F0] overflow-hidden">
                        <div className="p-10 border-b border-[#F5F2F0] flex justify-between items-center bg-white/50 backdrop-blur-md sticky top-0 z-10">
                            <h3 className="text-xl font-black text-[#2D241E] flex items-center gap-3">
                                <div className="w-2 h-8 bg-emerald-600 rounded-full"></div>
                                Tiket Aktif
                            </h3>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-[#FDFCFB]">
                                        <th className="p-10 pb-6 text-[10px] font-black text-[#8C837D] uppercase tracking-widest leading-none">Pengirim / Unit</th>
                                        <th className="p-10 pb-6 text-[10px] font-black text-[#8C837D] uppercase tracking-widest leading-none">Subjek Keluhan</th>
                                        <th className="p-10 pb-6 text-[10px] font-black text-[#8C837D] uppercase tracking-widest leading-none text-center">Status</th>
                                        <th className="p-10 pb-6 text-[10px] font-black text-[#8C837D] uppercase tracking-widest leading-none text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#F5F2F0]">
                                    {tickets.length > 0 ? (
                                        tickets.map((ticket) => (
                                            <tr key={ticket.id} className="group hover:bg-[#FDFCFB]/50 transition-all duration-500">
                                            <td className="p-10">
                                                <p className="text-xl font-black text-[#2D241E] group-hover:text-emerald-700 transition">{ticket.user?.name || 'Unknown'}</p>
                                                <p className="text-[10px] font-black text-[#8C837D] uppercase tracking-widest mt-1">{ticket.room_number} • {new Date(ticket.created_at).toLocaleDateString()}</p>
                                            </td>
                                            <td className="p-10">
                                                <p className="text-sm font-bold text-[#8C837D] leading-relaxed max-w-xs">{ticket.title}</p>
                                            </td>
                                                <td className="p-10 text-center">
                                                    <select 
                                                        className={`text-[10px] font-black uppercase tracking-widest rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 py-2 px-4 shadow-sm
                                                            ${ticket.status === 'pending' ? 'bg-red-50 text-red-600' : ''}
                                                            ${ticket.status === 'in_progress' ? 'bg-orange-50 text-orange-600' : ''}
                                                            ${ticket.status === 'resolved' ? 'bg-emerald-50 text-emerald-600' : ''}
                                                        `}
                                                        defaultValue={ticket.status}
                                                    >
                                                        <option value="pending">Pending</option>
                                                        <option value="in_progress">Processing</option>
                                                        <option value="resolved">Resolved</option>
                                                    </select>
                                                </td>
                                                <td className="p-10">
                                                    <div className="flex items-center justify-center gap-3">
                                                        <button className="p-3 rounded-2xl bg-[#2D241E] text-white hover:bg-emerald-600 transition shadow-lg text-[10px] font-black uppercase tracking-widest">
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

                </div>
            </div>
        </AdminLayout>
    );
}
