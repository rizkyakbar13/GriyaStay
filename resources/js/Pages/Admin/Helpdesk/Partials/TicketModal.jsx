import { useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function TicketModal({ ticket, onClose }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        status: '',
        admin_response: ''
    });

    useEffect(() => {
        if (ticket) {
            setData({
                status: ticket.status,
                admin_response: ticket.admin_response || ''
            });
        }
    }, [ticket]);

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.helpdesk.status', ticket.id), {
            onSuccess: () => {
                onClose();
                reset();
            }
        });
    };

    if (!ticket) return null;

    return (
        <div className="fixed inset-0 bg-[#064E3B]/20 backdrop-blur-md z-50 flex items-center justify-center p-6">
            <div className="bg-white w-full max-w-lg rounded-[3.5rem] p-12 shadow-2xl animate-in zoom-in-95 duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-50 rounded-full blur-3xl -mr-20 -mt-20 -z-10"></div>
                
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-lg font-black text-emerald-600 uppercase border border-emerald-100">
                        {ticket.user?.name ? ticket.user.name.charAt(0) : '?'}
                    </div>
                    <div>
                        <h3 className="text-2xl font-black text-[#064E3B] tracking-tighter uppercase font-outfit leading-none">Process Ticket</h3>
                        <p className="text-neutral-400 text-[10px] font-black uppercase tracking-widest mt-1 italic">Ref: #{ticket.id.toString().padStart(4, '0')}</p>
                    </div>
                </div>
                
                <form onSubmit={submit} className="space-y-8">
                    <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Current Status</label>
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { id: 'pending', label: 'Pending', color: 'orange' },
                                { id: 'in_progress', label: 'Active', color: 'blue' },
                                { id: 'resolved', label: 'Resolved', color: 'emerald' }
                            ].map((s) => (
                                <button 
                                    key={s.id}
                                    type="button"
                                    onClick={() => setData('status', s.id)}
                                    className={`py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest border-2 transition-all ${
                                        data.status === s.id 
                                            ? s.id === 'resolved' ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-900/20' :
                                              s.id === 'in_progress' ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-900/20' :
                                              'bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-900/20'
                                            : 'bg-neutral-50 text-neutral-400 border-neutral-100 hover:bg-neutral-100'
                                    }`}
                                >
                                    {s.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Official Admin Response</label>
                        <textarea 
                            className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-[#064E3B] font-bold text-sm transition-all outline-none h-40 resize-none"
                            placeholder="Provide details about the action taken or solution..."
                            value={data.admin_response}
                            onChange={e => setData('admin_response', e.target.value)}
                        />
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button type="button" onClick={onClose} className="flex-1 py-5 bg-neutral-50 text-neutral-400 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-neutral-100 transition-all">Cancel</button>
                        <button type="submit" disabled={processing} className="flex-[2] py-5 bg-[#064E3B] text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-800 shadow-xl shadow-emerald-950/20 transition-all">Update Status</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
