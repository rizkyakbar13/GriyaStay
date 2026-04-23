import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function RoomManagement({ auth, rooms, roomTypes, users }) {
    const [editingRoom, setEditingRoom] = useState(null);
    const [isAddingRoom, setIsAddingRoom] = useState(false);
    
    const { data, setData, post, processing, reset } = useForm({
        number: '',
        room_type_id: roomTypes && roomTypes[0]?.id,
        status: 'empty',
        occupant_name: '',
        user_id: '',
    });

    const openEditModal = (room) => {
        setEditingRoom(room);
        setData({
            number: room.room_number,
            status: room.status,
            occupant_name: room.occupant_name || '',
            room_type_id: room.room_type_id,
            user_id: room.user_id || ''
        });
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        post(route('admin.rooms.update', editingRoom.id), {
            onSuccess: () => {
                setEditingRoom(null);
                reset();
            }
        });
    };

    const handleCreate = (e) => {
        e.preventDefault();
        // For simplicity in this demo, we'll just handle update as requested
        // But keeping the structure for future creation
        setIsAddingRoom(false);
    };

    const statusColors = {
        'occupied': 'bg-emerald-50 text-emerald-700 border-emerald-100',
        'empty': 'bg-[#2D241E] text-white border-transparent',
        'cleaning': 'bg-orange-50 text-orange-700 border-orange-100 animate-pulse',
        'maintenance': 'bg-red-50 text-red-700 border-red-100'
    };

    return (
        <AdminLayout>
            <Head title="Manajemen Kamar - Griyastay" />

            <div className="pb-24 font-sans">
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
                                onClick={() => { reset(); setIsAddingRoom(true); }}
                                className="group flex items-center gap-4 bg-[#2D241E] px-8 py-5 rounded-[2rem] shadow-2xl shadow-[#2D241E]/10 hover:bg-emerald-600 transition-all duration-500"
                            >
                                <div className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center text-white group-hover:rotate-90 transition-all">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                </div>
                                <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Register New Unit</span>
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-[4rem] shadow-2xl shadow-[#064E3B]/5 border border-[#F5F2F0] overflow-hidden">
                        <div className="p-12 border-b border-[#F5F2F0] flex justify-between items-center bg-white/50 backdrop-blur-md sticky top-0 z-10">
                            <h3 className="text-2xl font-black text-[#2D241E] flex items-center gap-4 font-serif italic tracking-tighter">
                                <div className="w-2.5 h-10 bg-emerald-600 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                                Live <span className="text-emerald-600 not-italic font-sans">Operational Status</span>
                            </h3>
                            <div className="flex gap-4">
                                <select className="bg-[#FDFCFB] border border-[#F5F2F0] rounded-2xl py-4 px-8 text-[10px] font-black text-[#8C837D] uppercase tracking-widest focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer shadow-sm">
                                    <option>Global View</option>
                                    <option>Type Melati Only</option>
                                    <option>Type Mawar Only</option>
                                </select>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-[#FDFCFB]">
                                        <th className="p-12 pb-8 text-[10px] font-black text-[#8C837D] uppercase tracking-[0.3em] leading-none">Identity</th>
                                        <th className="p-12 pb-8 text-[10px] font-black text-[#8C837D] uppercase tracking-[0.3em] leading-none">Occupant</th>
                                        <th className="p-12 pb-8 text-[10px] font-black text-[#8C837D] uppercase tracking-[0.3em] leading-none">Sanitation</th>
                                        <th className="p-12 pb-8 text-[10px] font-black text-[#8C837D] uppercase tracking-[0.3em] leading-none text-center">Status</th>
                                        <th className="p-12 pb-8 text-[10px] font-black text-[#8C837D] uppercase tracking-[0.3em] leading-none text-center">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#F5F2F0]">
                                    {rooms.map((room) => (
                                         <tr key={room.id} className="group hover:bg-[#FDFCFB]/50 transition-all duration-700">
                                             <td className="p-12">
                                                 <div className="flex items-center gap-6">
                                                      <div className="w-16 h-16 rounded-[1.5rem] overflow-hidden shadow-lg border-2 border-white group-hover:border-emerald-500 transition-all duration-500">
                                                         <img 
                                                             src={room.room_type?.name.includes('Melati') ? 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' : 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'} 
                                                             alt="" 
                                                             className="w-full h-full object-cover"
                                                         />
                                                      </div>
                                                      <div>
                                                         <p className="text-2xl font-black text-[#2D241E] font-serif italic tracking-tighter group-hover:text-emerald-700 transition leading-none">{room.room_number}</p>
                                                         <div className="flex items-center gap-2 mt-2">
                                                             <div className="w-1 h-1 bg-emerald-500 rounded-full"></div>
                                                             <p className="text-[9px] font-black text-[#8C837D] uppercase tracking-widest">{room.room_type?.name}</p>
                                                         </div>
                                                      </div>
                                                 </div>
                                             </td>
                                             <td className="p-12">
                                                 <div className="flex items-center gap-4">
                                                     <div className="w-10 h-10 rounded-xl bg-neutral-50 flex items-center justify-center text-xs font-black text-[#8C837D] border border-white shadow-sm group-hover:bg-white transition-colors">
                                                         {room.occupant_name ? room.occupant_name.charAt(0) : <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>}
                                                     </div>
                                                     <p className="text-xs font-bold text-[#2D241E] italic">{room.occupant_name || 'No Tenant'}</p>
                                                 </div>
                                             </td>
                                             <td className="p-12 text-xs font-bold text-[#8C837D] italic">
                                                 <div className="flex items-center gap-2">
                                                     <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                                                     Cleaned & Ready
                                                 </div>
                                             </td>
                                             <td className="p-12 text-center">
                                                 <span className={`inline-flex items-center px-6 py-2.5 rounded-full font-black text-[9px] uppercase tracking-[0.2em] border shadow-sm transition-all duration-500
                                                     ${statusColors[room.status] || 'bg-neutral-50 text-neutral-400 border-neutral-100'}
                                                 `}>
                                                     {room.status === 'empty' ? 'Available' : 'Occupied'}
                                                 </span>
                                             </td>
                                             <td className="p-12">
                                                 <div className="flex items-center justify-center gap-3">
                                                     <button 
                                                         onClick={() => openEditModal(room)}
                                                         className="w-10 h-10 rounded-xl bg-neutral-50 flex items-center justify-center text-[#8C837D] hover:bg-[#2D241E] hover:text-white transition-all shadow-sm"
                                                     >
                                                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                                     </button>
                                                 </div>
                                             </td>
                                         </tr>
                                     ))}
                                 </tbody>
                             </table>
                         </div>
                     </div>
                 </div>
             </div>
 
             {/* Edit Modal */}
             {editingRoom && (
                 <div className="fixed inset-0 bg-[#064E3B]/20 backdrop-blur-md z-50 flex items-center justify-center p-6">
                     <div className="bg-white w-full max-w-xl rounded-[3.5rem] p-12 lg:p-16 shadow-[0_64px_128px_-32px_rgba(6,78,59,0.12)] animate-in zoom-in-95 duration-500 relative overflow-hidden">
                         <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 -z-10"></div>
                         
                         <div className="flex justify-between items-start mb-12">
                             <div className="space-y-2">
                                 <p className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-600">Update Suite Details</p>
                                 <h2 className="text-4xl font-black text-[#2D241E] tracking-tight font-outfit italic">Edit <span className="text-emerald-600 not-italic font-serif">{editingRoom.room_number}</span></h2>
                             </div>
                             <button onClick={() => setEditingRoom(null)} className="w-12 h-12 rounded-2xl bg-neutral-50 flex items-center justify-center text-neutral-400 hover:bg-red-50 hover:text-red-500 transition-all">
                                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                             </button>
                         </div>
 
                         <form onSubmit={handleUpdate} className="space-y-10">
                             <div className="grid md:grid-cols-2 gap-8">
                                 <div className="space-y-4">
                                     <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Room Number</label>
                                     <input 
                                         type="text"
                                         disabled
                                         value={data.number}
                                         className="w-full px-8 py-5 bg-neutral-100 border-2 border-neutral-100 rounded-2xl outline-none font-bold text-sm cursor-not-allowed"
                                     />
                                 </div>
                                 <div className="space-y-4">
                                     <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Operational Status</label>
                                     <select 
                                         value={data.status}
                                         onChange={e => setData('status', e.target.value)}
                                         className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none font-bold text-sm appearance-none"
                                     >
                                         <option value="empty">Available</option>
                                         <option value="occupied">Occupied</option>
                                     </select>
                                 </div>
                             </div>
 
                             <div className="space-y-4">
                                 <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Occupant Name</label>
                                 <input 
                                     type="text"
                                     value={data.occupant_name}
                                     onChange={e => setData('occupant_name', e.target.value)}
                                     placeholder="e.g. Budi Santoso"
                                     className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none font-bold text-sm transition-all"
                                 />
                             </div>

                             <div className="space-y-4">
                                 <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Linked User Account (Optional)</label>
                                 <select 
                                     value={data.user_id}
                                     onChange={e => setData('user_id', e.target.value)}
                                     className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none font-bold text-sm appearance-none cursor-pointer"
                                 >
                                     <option value="">No Account Linked</option>
                                     {users?.map(user => (
                                         <option key={user.id} value={user.id}>{user.name} ({user.email})</option>
                                     ))}
                                 </select>
                             </div>
 
                             <div className="pt-6 flex gap-4">
                                 <button type="button" onClick={() => setEditingRoom(null)} className="flex-1 py-5 bg-neutral-50 text-neutral-400 text-[10px] font-black uppercase tracking-widest rounded-[1.5rem] hover:bg-neutral-100 transition-all">Discard Changes</button>
                                 <button type="submit" disabled={processing} className="flex-[2] py-5 bg-[#064E3B] text-white text-[10px] font-black uppercase tracking-widest rounded-[1.5rem] hover:bg-emerald-800 shadow-2xl shadow-emerald-950/20 transition-all active:scale-95">
                                     Save Operational Update
                                 </button>
                             </div>
                         </form>
                     </div>
                 </div>
             )}
            {/* Register New Unit Modal */}
            {isAddingRoom && (
                <div className="fixed inset-0 bg-[#064E3B]/20 backdrop-blur-md z-50 flex items-center justify-center p-6">
                    <div className="bg-white w-full max-w-xl rounded-[3.5rem] p-12 lg:p-16 shadow-[0_64px_128px_-32px_rgba(6,78,59,0.12)] animate-in zoom-in-95 duration-500 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 -z-10"></div>
                        
                        <div className="flex justify-between items-start mb-12">
                            <div className="space-y-2">
                                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-600">Inventory Expansion</p>
                                <h2 className="text-4xl font-black text-[#2D241E] tracking-tight font-outfit italic">Register <span className="text-emerald-600 not-italic font-serif">New Suite</span></h2>
                            </div>
                            <button onClick={() => setIsAddingRoom(false)} className="w-12 h-12 rounded-2xl bg-neutral-50 flex items-center justify-center text-neutral-400 hover:bg-red-50 hover:text-red-500 transition-all">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>

                        <form onSubmit={handleCreate} className="space-y-10">
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Suite Identifier</label>
                                    <input 
                                        type="text"
                                        placeholder="e.g. Melati 05"
                                        value={data.number}
                                        onChange={e => setData('number', e.target.value)}
                                        className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none font-bold text-sm"
                                        required
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Suite Category</label>
                                    <select 
                                        value={data.type}
                                        onChange={e => setData('type', e.target.value)}
                                        className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none font-bold text-sm appearance-none"
                                    >
                                        <option value="Tipe Melati">Type Melati</option>
                                        <option value="Tipe Mawar">Type Mawar</option>
                                    </select>
                                </div>
                            </div>

                            <div className="p-8 bg-emerald-50 rounded-[2rem] border border-emerald-100">
                                <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-2 italic">Initial Configuration</p>
                                <p className="text-xs text-emerald-600 font-medium">The new unit will be automatically registered with the status <span className="font-black uppercase italic">Available</span> and ready to be booked by tenants.</p>
                            </div>

                            <div className="pt-6 flex gap-4">
                                <button type="button" onClick={() => setIsAddingRoom(false)} className="flex-1 py-5 bg-neutral-50 text-neutral-400 text-[10px] font-black uppercase tracking-widest rounded-[1.5rem] hover:bg-neutral-100 transition-all">Cancel</button>
                                <button type="submit" className="flex-[2] py-5 bg-[#064E3B] text-white text-[10px] font-black uppercase tracking-widest rounded-[1.5rem] hover:bg-emerald-800 shadow-2xl shadow-emerald-950/20 transition-all active:scale-95">
                                    Deploy New Suite
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
