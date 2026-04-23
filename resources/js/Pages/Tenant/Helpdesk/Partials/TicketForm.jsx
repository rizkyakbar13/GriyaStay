import { useForm } from '@inertiajs/react';

export default function TicketForm() {
    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        room_number: '',
        description: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('tenant.helpdesk.store'), {
            onSuccess: () => reset(),
        });
    };

    return (
        <form onSubmit={submit} className="bg-white p-12 rounded-[3.5rem] border border-neutral-100 shadow-[0_48px_96px_-32px_rgba(6,78,59,0.08)] space-y-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 -z-10"></div>

            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Subject</label>
                    <input
                        type="text"
                        value={data.title}
                        onChange={e => setData('title', e.target.value)}
                        className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-[#064E3B] font-bold text-sm transition-all outline-none"
                        placeholder="e.g: AC not cooling"
                    />
                    {errors.title && <p className="text-red-500 text-[10px] font-bold ml-4 uppercase">{errors.title}</p>}
                </div>
                <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Unit Number</label>
                    <input
                        type="text"
                        value={data.room_number}
                        onChange={e => setData('room_number', e.target.value)}
                        className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-[#064E3B] font-bold text-sm transition-all outline-none"
                        placeholder="e.g: M-01"
                    />
                    {errors.room_number && <p className="text-red-500 text-[10px] font-bold ml-4 uppercase">{errors.room_number}</p>}
                </div>
            </div>

            <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Detailed Description</label>
                <textarea
                    value={data.description}
                    onChange={e => setData('description', e.target.value)}
                    className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-[#064E3B] font-bold text-sm transition-all outline-none h-40 resize-none"
                    placeholder="Describe the issue you are experiencing..."
                />
                {errors.description && <p className="text-red-500 text-[10px] font-bold ml-4 uppercase">{errors.description}</p>}
            </div>

            <div className="pt-4 space-y-6">
                <button
                    disabled={processing}
                    className="w-full py-6 bg-[#064E3B] text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl hover:bg-emerald-800 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-4"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7-7 7" /></svg>
                    SUBMIT REPORT TO ADMIN
                </button>
            </div>
        </form>
    );
}
