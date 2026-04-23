import RoomRow from './RoomRow';

export default function RoomTable({ rooms, onEdit, statusColors }) {
    return (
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
                        {rooms && rooms.length > 0 ? (
                            rooms.map((room) => (
                                <RoomRow 
                                    key={room.id} 
                                    room={room} 
                                    onEdit={onEdit} 
                                    statusColors={statusColors} 
                                />
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="p-20 text-center text-[#8C837D] italic font-medium">No units found matching criteria</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
