export default function TicketRow({ ticket, onEdit }) {
    const getStatusStyles = (status) => {
        switch (status) {
            case 'resolved':
                return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'in_progress':
                return 'bg-blue-50 text-blue-600 border-blue-100';
            default:
                return 'bg-orange-50 text-orange-600 border-orange-100';
        }
    };

    return (
        <tr className="group hover:bg-emerald-50/10 transition-colors">
            <td className="px-10 py-8">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-[10px] font-black text-neutral-400 uppercase border border-neutral-50 shadow-sm overflow-hidden">
                        {ticket.user?.name ? ticket.user.name.charAt(0) : '?'}
                    </div>
                    <div className="space-y-1">
                        <div className="font-black text-[#064E3B] text-base tracking-tighter leading-none uppercase">
                            {ticket.title}
                        </div>
                        <div className="text-[10px] font-bold text-neutral-400 tracking-tight">
                            By: <span className="text-neutral-500">{ticket.user?.name}</span> <span className="text-neutral-300 font-medium ml-1">({ticket.room_number})</span>
                        </div>
                    </div>
                </div>
            </td>
            <td className="px-10 py-8">
                <p className="text-[11px] font-medium text-neutral-500 italic line-clamp-1 max-w-xs">
                    "{ticket.description}"
                </p>
            </td>
            <td className="px-10 py-8">
                <span className="font-bold text-neutral-400 uppercase tracking-widest text-[9px]">
                    {ticket.human_date}
                </span>
            </td>
            <td className="px-10 py-8">
                <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border-2 ${getStatusStyles(ticket.status)}`}>
                    {ticket.status.replace('_', ' ')}
                </span>
            </td>
            <td className="px-10 py-8 text-right">
                <button 
                    onClick={() => onEdit(ticket)}
                    className="px-6 py-3 bg-[#064E3B] text-white text-[9px] font-black rounded-2xl hover:bg-emerald-800 transition-all uppercase tracking-[0.2em] shadow-lg shadow-emerald-950/10 active:scale-95"
                >
                    Update Progress
                </button>
            </td>
        </tr>
    );
}
