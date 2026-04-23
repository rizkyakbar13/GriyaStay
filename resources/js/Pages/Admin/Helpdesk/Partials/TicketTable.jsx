import TicketRow from './TicketRow';

export default function TicketTable({ tickets, onEdit }) {
    return (
        <div className="bg-white rounded-[3.5rem] border border-neutral-100 overflow-hidden shadow-2xl shadow-[#064E3B]/5">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-neutral-50/50 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 border-b border-neutral-50">
                        <th className="px-10 py-8">Issue & Reporter</th>
                        <th className="px-10 py-8">Description</th>
                        <th className="px-10 py-8">Date</th>
                        <th className="px-10 py-8">Status</th>
                        <th className="px-10 py-8 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                    {tickets && tickets.length > 0 ? (
                        tickets.map((ticket) => (
                            <TicketRow key={ticket.id} ticket={ticket} onEdit={onEdit} />
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="px-10 py-32 text-center space-y-6 bg-neutral-50/20">
                                <div className="text-neutral-200 text-7xl font-thin select-none">∅</div>
                                <p className="text-[10px] font-black text-neutral-300 uppercase tracking-[0.5em] italic">No Reports Requiring Attention</p>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
