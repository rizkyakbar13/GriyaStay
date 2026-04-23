import { useState, useEffect } from 'react';
import { useForm } from '@inertiajs/react';

export default function NewEntryModal({ isOpen, onClose, onSuccess }) {
    const [rooms, setRooms] = useState([]);
    const { data, setData, post, processing, reset, errors } = useForm({
        room_id: '',
        tenant_name: '',
        entry_date: new Date().toISOString().split('T')[0],
        amount: '',
        notes: 'Manual Booking (Offline)'
    });

    useEffect(() => {
        if (isOpen) {
            fetchAvailableRooms();
        }
    }, [isOpen]);

    const fetchAvailableRooms = async () => {
        try {
            const response = await fetch('/admin/rooms'); // Assuming this returns rooms data or similar
            // For now, let's fetch from the catalog-like source if available or just list rooms
            // Let's use a simpler approach for this demo:
            const res = await fetch(route('admin.rooms'));
            // If it's an Inertia response, it might be tricky to fetch as JSON directly
            // but usually Admin controllers return data.
        } catch (error) {
            console.error('Error fetching rooms:', error);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.dashboard.manual_entry'), {
            onSuccess: () => {
                reset();
                onClose();
                onSuccess();
            }
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-[#064E3B]/20 backdrop-blur-md z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-xl rounded-[3rem] p-12 lg:p-16 shadow-[0_64px_128px_-32px_rgba(6,78,59,0.12)] relative overflow-hidden">
                {/* Fixed Overlapping: Moving decorative element and adjusting button position */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -ml-16 -mt-16 -z-10"></div>
                
                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-12">
                        <div className="space-y-4"> {/* Added spacing for text clutter fix */}
                            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-100">
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </div>
                            <div>
                                <h3 className="text-3xl font-black text-[#064E3B] tracking-tighter uppercase font-outfit leading-tight">Manual Entry</h3>
                                <p className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.2em] mt-3 bg-neutral-50 inline-block px-3 py-1 rounded-md">Input Booking Offline / Go-Show</p>
                            </div>
                        </div>
                        {/* Close button with proper spacing */}
                        <button onClick={onClose} className="w-10 h-10 rounded-xl bg-neutral-50 flex items-center justify-center text-neutral-400 hover:bg-red-50 hover:text-red-500 transition-all shadow-sm">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>

                    <form onSubmit={submit} className="space-y-8">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Tenant Name</label>
                                <input 
                                    type="text" 
                                    className="w-full px-8 py-4 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none text-sm font-bold transition-all"
                                    value={data.tenant_name}
                                    onChange={e => setData('tenant_name', e.target.value)}
                                    placeholder="Full Name"
                                />
                                {errors.tenant_name && <p className="text-red-500 text-[8px] font-bold ml-4">{errors.tenant_name}</p>}
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Payment Amount</label>
                                <input 
                                    type="number" 
                                    className="w-full px-8 py-4 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none text-sm font-bold transition-all"
                                    value={data.amount}
                                    onChange={e => setData('amount', e.target.value)}
                                    placeholder="Rp"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Select Room</label>
                                <select 
                                    className="w-full px-8 py-4 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none text-sm font-bold transition-all appearance-none"
                                    value={data.room_id}
                                    onChange={e => setData('room_id', e.target.value)}
                                >
                                    <option value="">Select Unit...</option>
                                    <option value="1">Melati 01</option>
                                    <option value="2">Melati 02</option>
                                    <option value="3">Mawar 01</option>
                                    <option value="4">Mawar 02</option>
                                </select>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Entry Date</label>
                                <input 
                                    type="date" 
                                    className="w-full px-8 py-4 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none text-sm font-bold transition-all"
                                    value={data.entry_date}
                                    onChange={e => setData('entry_date', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="pt-6">
                            <button 
                                type="submit" 
                                disabled={processing}
                                className="w-full py-5 bg-[#064E3B] text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl hover:bg-emerald-800 transition-all active:scale-95 disabled:opacity-50"
                            >
                                Save Manual Entry
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
