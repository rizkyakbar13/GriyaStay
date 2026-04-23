import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import RoomTable from './Partials/RoomTable';
import RoomEditModal from './Partials/RoomEditModal';

export default function RoomManagement({ rooms, roomTypes, users }) {
    const [editingRoom, setEditingRoom] = useState(null);
    const [isAddingRoom, setIsAddingRoom] = useState(false);
    
    const statusColors = {
        'occupied': 'bg-emerald-50 text-emerald-700 border-emerald-100',
        'empty': 'bg-[#2D241E] text-white border-transparent',
        'cleaning': 'bg-orange-50 text-orange-700 border-orange-100 animate-pulse',
        'maintenance': 'bg-red-50 text-red-700 border-red-100'
    };

    return (
        <AdminLayout>
            <Head title="Manajemen Kamar - Griyastay" />

            <div className="pb-24 font-sans px-6 lg:px-12 pt-12">
                <div className="max-w-7xl mx-auto">
                    
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100/50">
                                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Precision Asset Inventory</span>
                            </div>
                            <h1 className="text-5xl font-black text-[#2D241E] tracking-tight italic font-outfit">Suite <span className="text-emerald-600 not-italic font-serif">Inventory.</span></h1>
                            <p className="text-[#8C837D] font-medium max-w-md leading-relaxed italic">Monitor unit status, occupancy, and maintenance schedules in real-time.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button 
                                onClick={() => setIsAddingRoom(true)}
                                className="group flex items-center gap-4 bg-[#2D241E] px-8 py-5 rounded-[2rem] shadow-2xl shadow-[#2D241E]/10 hover:bg-emerald-600 transition-all duration-500"
                            >
                                <div className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center text-white group-hover:rotate-90 transition-all">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                </div>
                                <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Register New Unit</span>
                            </button>
                        </div>
                    </div>

                    <RoomTable 
                        rooms={rooms.data || []} 
                        onEdit={(room) => setEditingRoom(room)} 
                        statusColors={statusColors} 
                    />
                </div>
            </div>

            <RoomEditModal 
                room={editingRoom} 
                users={users} 
                onClose={() => setEditingRoom(null)} 
            />
        </AdminLayout>
    );
}
