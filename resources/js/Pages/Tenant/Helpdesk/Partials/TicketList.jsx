import TicketItem from './TicketItem';

export default function TicketList({ tickets }) {
    return (
        <div className="lg:col-span-3 space-y-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 border-b border-neutral-100 pb-12">
                <div>
                    <h2 className="text-3xl font-bold text-[#064E3B] tracking-tight">Report Status.</h2>
                    <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mt-2">List of issues being processed by the admin.</p>
                </div>
                <div className="px-6 py-3 bg-neutral-50 rounded-xl border border-neutral-100 text-[10px] font-black uppercase tracking-widest text-neutral-400">
                    Total Tickets: {tickets?.length || 0}
                </div>
            </div>

            <div className="grid gap-8">
                {tickets && tickets.map((ticket) => (
                    <TicketItem key={ticket.id} ticket={ticket} />
                ))}
                
                {(!tickets || tickets.length === 0) && (
                    <div className="py-40 text-center space-y-8 bg-neutral-50/50 rounded-[3rem] border-2 border-dashed border-neutral-100">
                        <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center mx-auto text-neutral-200 shadow-xl">
                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                        </div>
                        <div className="space-y-2">
                            <p className="text-lg font-bold text-neutral-600 italic tracking-tight">No Report History Found</p>
                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-300">All systems functioning normally.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
