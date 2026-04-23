export default function Step2Personal({ data, setData, auth, nextStep, prevStep, errors }) {
    const labelStyles = "text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 ml-4 mb-3 block";
    const inputStyles = "w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-[1.5rem] focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-600 font-bold text-neutral-800 transition-all outline-none";

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="space-y-10">
                <div className="space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 ml-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 mb-0">Guest Name (Occupant)</label>
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative">
                                <input 
                                    type="checkbox" 
                                    className="peer sr-only"
                                    checked={data.tenant_name === auth.user.name}
                                    onChange={(e) => {
                                        if (e.target.checked) setData('tenant_name', auth.user.name);
                                        else setData('tenant_name', '');
                                    }}
                                />
                                <div className="w-10 h-6 bg-neutral-100 rounded-full peer-checked:bg-emerald-500 transition-all duration-300"></div>
                                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 peer-checked:translate-x-4"></div>
                            </div>
                            <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-emerald-600 transition-colors">I am the occupant</span>
                        </label>
                    </div>
                    <input 
                        type="text" 
                        value={data.tenant_name}
                        onChange={e => setData('tenant_name', e.target.value)}
                        placeholder="Enter the full name of the person who will occupy the room"
                        className={inputStyles}
                    />
                    {errors.tenant_name && <p className="text-red-500 text-[10px] font-bold ml-4 uppercase">{errors.tenant_name}</p>}
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <label className={labelStyles}>Email Address</label>
                        <input 
                            type="email" 
                            value={data.email}
                            readOnly
                            className={`${inputStyles} opacity-50 cursor-not-allowed`}
                        />
                    </div>
                    <div className="space-y-4">
                        <label className={labelStyles}>WhatsApp Number</label>
                        <input 
                            type="tel" 
                            value={data.phone}
                            onChange={e => setData('phone', e.target.value)}
                            placeholder="0812..."
                            className={inputStyles}
                        />
                        {errors.phone && <p className="text-red-500 text-[10px] font-bold ml-4 uppercase">{errors.phone}</p>}
                    </div>
                </div>
            </div>

            <div className="pt-8 flex gap-6">
                <button type="button" onClick={prevStep} className="flex-1 py-5 border-2 border-neutral-100 text-neutral-300 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-neutral-50 transition-all">Previous</button>
                <button 
                    type="button" 
                    onClick={nextStep}
                    disabled={!data.tenant_name || !data.phone}
                    className="flex-[2] py-5 bg-[#064E3B] text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-emerald-800 transition-all disabled:opacity-20"
                >
                    Confirm Details
                </button>
            </div>
        </div>
    );
}
