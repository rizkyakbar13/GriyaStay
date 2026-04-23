export default function TicketItem({ ticket }) {
    const getStatusStyles = (status) => {
        switch (status) {
            case 'Resolved':
                return 'bg-emerald-50 text-emerald-600 border-emerald-200';
            case 'In Progress':
                return 'bg-blue-50 text-blue-600 border-blue-200';
            default:
                return 'bg-orange-50 text-orange-600 border-orange-200';
        }
    };

    return (
        <div className="bg-white p-10 rounded-[2.5rem] border border-neutral-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 shadow-sm hover:shadow-2xl hover:border-emerald-100 transition-all duration-500 group">
            <div className="space-y-4">
                <div className="inline-block px-4 py-1 bg-neutral-50 text-neutral-300 text-[8px] font-black rounded-lg uppercase tracking-[0.2em] group-hover:text-emerald-500 transition-colors">
                    Ref: #{ticket.id.toString().padStart(4, '0')}
                </div>
                <h4 className="font-bold text-neutral-800 text-2xl tracking-tight leading-none uppercase">{ticket.title}</h4>
                <p className="text-sm text-neutral-400 line-clamp-2 max-w-md font-medium italic">"{ticket.description}"</p>
                <div className="flex items-center gap-3 text-[10px] font-bold text-neutral-300 uppercase tracking-widest">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    Date Reported: {ticket.created_at}
                </div>
                {ticket.admin_response && (
                    <div className="mt-4 p-6 bg-emerald-50 rounded-2xl border border-emerald-100 space-y-2">
                        <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Admin Response:</p>
                        <p className="text-xs font-bold text-[#064E3B] leading-relaxed italic">"{ticket.admin_response}"</p>
                    </div>
                )}
            </div>
            <div className="flex flex-col items-center gap-4">
                <span className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border-2 ${getStatusStyles(ticket.status)}`}>
                    {ticket.status}
                </span>
                <div className="w-12 h-1 bg-neutral-100 rounded-full group-hover:bg-emerald-500 transition-all duration-700"></div>
            </div>
        </div>
    );
}
