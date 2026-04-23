import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import TicketTable from './Partials/TicketTable';
import TicketModal from './Partials/TicketModal';

export default function AdminHelpdesk({ tickets }) {
    const [selectedTicket, setSelectedTicket] = useState(null);
    
    // tickets.data because of API Resource collection wrapper
    const ticketData = tickets.data || [];

    return (
        <AdminLayout>
            <Head title="Helpdesk Management - Griyastay" />
            
            <div className="py-12 px-6 lg:px-12 bg-[#FDFCFB] min-h-screen">
                <div className="max-w-7xl mx-auto space-y-12">
                    
                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="w-8 h-1 bg-emerald-500 rounded-full"></span>
                                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400">Support Hub</p>
                            </div>
                            <h1 className="text-5xl font-black text-[#064E3B] tracking-tight italic font-outfit leading-none">Resident <span className="text-emerald-500 not-italic font-serif">Reports.</span></h1>
                            <p className="text-neutral-400 font-medium max-w-2xl text-sm italic">Track and resolve technical issues or facility complaints raised by residents through an integrated tracking system.</p>
                        </div>
                        <div className="px-8 py-4 bg-emerald-50 rounded-2xl border border-emerald-100/50 flex items-center gap-4">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                            <span className="text-[10px] font-black text-[#064E3B] uppercase tracking-widest">
                                {ticketData.filter(t => t.status === 'pending').length} Urgent Tickets
                            </span>
                        </div>
                    </div>

                    {/* Table Component */}
                    <TicketTable 
                        tickets={ticketData} 
                        onEdit={(ticket) => setSelectedTicket(ticket)} 
                    />
                </div>
            </div>

            {/* Modal Component */}
            <TicketModal 
                ticket={selectedTicket} 
                onClose={() => setSelectedTicket(null)} 
            />
        </AdminLayout>
    );
}
