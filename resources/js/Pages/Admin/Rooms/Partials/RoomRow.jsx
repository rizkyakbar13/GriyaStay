export default function RoomRow({ room, onEdit, statusColors }) {
    return (
        <tr className="group hover:bg-[#FDFCFB]/50 transition-all duration-700">
            <td className="p-12">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-[1.5rem] overflow-hidden shadow-lg border-2 border-white group-hover:border-emerald-500 transition-all duration-500">
                        <img 
                            src={room.room_type?.name?.includes('Melati') ? 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' : 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'} 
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
                    {room.status === 'empty' ? 'Available' : room.status.toUpperCase()}
                </span>
            </td>
            <td className="p-12">
                <div className="flex items-center justify-center gap-3">
                    <button 
                        onClick={() => onEdit(room)}
                        className="w-10 h-10 rounded-xl bg-neutral-50 flex items-center justify-center text-[#8C837D] hover:bg-[#2D241E] hover:text-white transition-all shadow-sm"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                    </button>
                </div>
            </td>
        </tr>
    );
}
