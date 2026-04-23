import { useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function RoomEditModal({ room, onClose, users }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        number: '',
        status: '',
        occupant_name: '',
        user_id: ''
    });

    useEffect(() => {
        if (room) {
            setData({
                number: room.room_number,
                status: room.status,
                occupant_name: room.occupant_name || '',
                user_id: room.user_id || ''
            });
        }
    }, [room]);

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.rooms.update', room.id), {
            onSuccess: () => {
                onClose();
                reset();
            }
        });
    };

    if (!room) return null;

    return (
        <div className="fixed inset-0 bg-[#064E3B]/20 backdrop-blur-md z-50 flex items-center justify-center p-6">
            <div className="bg-white w-full max-w-xl rounded-[3.5rem] p-12 lg:p-16 shadow-[0_64px_128px_-32px_rgba(6,78,59,0.12)] animate-in zoom-in-95 duration-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 -z-10"></div>
                
                <div className="flex justify-between items-start mb-12">
                    <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-600">Update Suite Details</p>
                        <h2 className="text-4xl font-black text-[#2D241E] tracking-tight font-outfit italic">Edit <span className="text-emerald-600 not-italic font-serif">{room.room_number}</span></h2>
                    </div>
                    <button onClick={onClose} className="w-12 h-12 rounded-2xl bg-neutral-50 flex items-center justify-center text-neutral-400 hover:bg-red-50 hover:text-red-500 transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <form onSubmit={submit} className="space-y-10">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Room Number</label>
                            <input 
                                type="text"
                                disabled
                                value={data.number}
                                className="w-full px-8 py-5 bg-neutral-100 border-2 border-neutral-100 rounded-2xl outline-none font-bold text-sm cursor-not-allowed"
                            />
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Operational Status</label>
                            <select 
                                value={data.status}
                                onChange={e => setData('status', e.target.value)}
                                className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none font-bold text-sm appearance-none"
                            >
                                <option value="empty">Available</option>
                                <option value="occupied">Occupied</option>
                                <option value="cleaning">Cleaning</option>
                                <option value="maintenance">Maintenance</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Occupant Name</label>
                        <input 
                            type="text"
                            value={data.occupant_name}
                            onChange={e => setData('occupant_name', e.target.value)}
                            placeholder="e.g. Budi Santoso"
                            className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none font-bold text-sm transition-all"
                        />
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-4">Linked User Account (Optional)</label>
                        <select 
                            value={data.user_id}
                            onChange={e => setData('user_id', e.target.value)}
                            className="w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:border-emerald-500 outline-none font-bold text-sm appearance-none cursor-pointer"
                        >
                            <option value="">No Account Linked</option>
                            {users?.map(user => (
                                <option key={user.id} value={user.id}>{user.name} ({user.email})</option>
                            ))}
                        </select>
                    </div>

                    <div className="pt-6 flex gap-4">
                        <button type="button" onClick={onClose} className="flex-1 py-5 bg-neutral-50 text-neutral-400 text-[10px] font-black uppercase tracking-widest rounded-[1.5rem] hover:bg-neutral-100 transition-all">Discard Changes</button>
                        <button type="submit" disabled={processing} className="flex-[2] py-5 bg-[#064E3B] text-white text-[10px] font-black uppercase tracking-widest rounded-[1.5rem] hover:bg-emerald-800 shadow-2xl shadow-emerald-950/20 transition-all active:scale-95">
                            Save Operational Update
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
