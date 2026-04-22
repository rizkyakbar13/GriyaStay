import MainLayout from '@/Layouts/MainLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Index({ tickets }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        description: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('tenant.helpdesk.store'), {
            onSuccess: () => reset(),
        });
    };

    return (
        <MainLayout>
            <Head title="Pusat Bantuan - Griyastay" />

            <div className="max-w-7xl mx-auto py-24 px-6 lg:px-12 grid lg:grid-cols-5 gap-16">
                {/* INTERACTIVE FORM SECTION */}
                <div className="lg:col-span-2 space-y-12">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-[2px] bg-emerald-500"></div>
                            <h3 className="text-[#064E3B] font-black uppercase tracking-[0.4em] text-[10px]">Support Hub</h3>
                        </div>
                        <h1 className="text-5xl font-bold text-[#064E3B] tracking-tighter italic">Lapor <br />Keluhan.</h1>
                        <p className="text-neutral-500 text-lg leading-relaxed font-medium">Bantu kami menjaga kenyamanan Anda. Laporkan kendala teknis atau fasilitas secara instan.</p>
                    </div>

                    <form onSubmit={submit} className="bg-white p-12 rounded-[3.5rem] border border-neutral-100 shadow-[0_48px_96px_-32px_rgba(6,78,59,0.08)] space-y-10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 -z-10"></div>

                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Subjek Masalah</label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={e => setData('title', e.target.value)}
                                className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-[#064E3B] font-bold text-sm transition-all outline-none"
                                placeholder="Cth: Kebocoran Atap / AC Tidak Dingin"
                            />
                            {errors.title && <p className="text-red-500 text-[10px] font-bold ml-4 uppercase">{errors.title}</p>}
                        </div>

                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Deskripsi Kronologi</label>
                            <textarea
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                                className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-[#064E3B] font-bold text-sm transition-all outline-none h-40 resize-none"
                                placeholder="Jelaskan detail kendala yang Anda alami..."
                            />
                            {errors.description && <p className="text-red-500 text-[10px] font-bold ml-4 uppercase">{errors.description}</p>}
                        </div>

                        <div className="pt-4 space-y-6">
                            <button
                                disabled={processing}
                                className="w-full py-6 bg-[#064E3B] text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl hover:bg-emerald-800 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-4"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7-7 7" /></svg>
                                KIRIM LAPORAN KE ADMIN
                            </button>
                        </div>
                    </form>
                </div>

                {/* TRACKING LIST SECTION */}
                <div className="lg:col-span-3 space-y-12">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 border-b border-neutral-100 pb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-[#064E3B] tracking-tight">Status Laporan.</h2>
                            <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mt-2">Daftar keluhan yang sedang diproses oleh admin.</p>
                        </div>
                        <div className="px-6 py-3 bg-neutral-50 rounded-xl border border-neutral-100 text-[10px] font-black uppercase tracking-widest text-neutral-400">
                            Total Tiket: {tickets?.length || 0}
                        </div>
                    </div>

                    <div className="grid gap-8">
                        {tickets && tickets.map((ticket) => (
                            <div key={ticket.id} className="bg-white p-10 rounded-[2.5rem] border border-neutral-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 shadow-sm hover:shadow-2xl hover:border-emerald-100 transition-all duration-500 group">
                                <div className="space-y-4">
                                    <div className="inline-block px-4 py-1 bg-neutral-50 text-neutral-300 text-[8px] font-black rounded-lg uppercase tracking-[0.2em] group-hover:text-emerald-500 transition-colors">
                                        Ref: #{ticket.id.toString().padStart(4, '0')}
                                    </div>
                                    <h4 className="font-bold text-neutral-800 text-2xl tracking-tight leading-none uppercase">{ticket.title}</h4>
                                    <p className="text-sm text-neutral-400 line-clamp-2 max-w-md font-medium italic">"{ticket.description}"</p>
                                    <div className="flex items-center gap-3 text-[10px] font-bold text-neutral-300 uppercase tracking-widest">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                        Laporan Masuk: {new Date(ticket.created_at).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className="flex flex-col items-center gap-4">
                                    <span className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border-2 ${ticket.status === 'Resolved' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                                            ticket.status === 'In Progress' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                                                'bg-orange-50 text-orange-600 border-orange-200'
                                        }`}>
                                        {ticket.status}
                                    </span>
                                    <div className="w-12 h-1 bg-neutral-100 rounded-full group-hover:bg-emerald-500 transition-all duration-700"></div>
                                </div>
                            </div>
                        ))}
                        {(!tickets || tickets.length === 0) && (
                            <div className="py-40 text-center space-y-8 bg-neutral-50/50 rounded-[3rem] border-2 border-dashed border-neutral-100">
                                <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center mx-auto text-neutral-200 shadow-xl">
                                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-lg font-bold text-neutral-600 italic tracking-tight">Belum Ada Riwayat Keluhan</p>
                                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-300">Semua sistem berfungsi normal.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
