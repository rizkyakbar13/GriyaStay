import MainLayout from '@/Layouts/MainLayout';
import { Head } from '@inertiajs/react';
import TicketForm from './Partials/TicketForm';
import TicketList from './Partials/TicketList';

export default function Index({ tickets }) {
    // tickets.data because of API Resource collection wrapper
    const ticketData = tickets.data || [];

    return (
        <MainLayout>
            <Head title="Support Hub - Griyastay" />

            <div className="max-w-7xl mx-auto py-24 px-6 lg:px-12 grid lg:grid-cols-5 gap-16">
                {/* INTERACTIVE FORM SECTION */}
                <div className="lg:col-span-2 space-y-12">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-[2px] bg-emerald-500"></div>
                            <h3 className="text-[#064E3B] font-black uppercase tracking-[0.4em] text-[10px]">Support Hub</h3>
                        </div>
                        <h1 className="text-5xl font-bold text-[#064E3B] tracking-tighter italic">Report <br />Issue.</h1>
                        <p className="text-neutral-500 text-lg leading-relaxed font-medium">Help us maintain your comfort. Report technical or facility issues instantly.</p>
                    </div>

                    <TicketForm />
                </div>

                {/* TRACKING LIST SECTION */}
                <TicketList tickets={ticketData} />
            </div>
        </MainLayout>
    );
}
