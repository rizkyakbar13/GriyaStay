export default function Step1Config({ data, setData, roomType, totalPrice, nextStep, errors, formatPrice }) {
    const labelStyles = "text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 ml-4 mb-3 block";
    const inputStyles = "w-full px-8 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-[1.5rem] focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-600 font-bold text-neutral-800 transition-all outline-none";

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="p-10 bg-emerald-50 rounded-[2.5rem] border border-emerald-100 flex items-center gap-8">
                <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                    <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=200&q=80" alt="" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Selected Unit</p>
                    <h4 className="text-3xl font-black text-[#064E3B] tracking-tighter">{roomType.name}</h4>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                    <label className={labelStyles}>Rental Duration (Months)</label>
                    <div className="grid grid-cols-2 gap-4">
                        {[1, 3, 6, 12].map((m) => (
                            <button 
                                key={m}
                                type="button"
                                onClick={() => setData('duration_months', m)}
                                className={`py-5 rounded-2xl font-bold text-sm transition-all border-2 ${data.duration_months === m ? 'bg-[#064E3B] text-white border-[#064E3B] shadow-xl' : 'bg-neutral-50 text-neutral-400 border-neutral-100 hover:bg-neutral-100'}`}
                            >
                                {m} Months
                            </button>
                        ))}
                    </div>
                </div>
                <div className="space-y-4">
                    <label className={labelStyles}>Start Date</label>
                    <input 
                        type="date" 
                        value={data.start_date}
                        onChange={e => setData('start_date', e.target.value)}
                        className={inputStyles} 
                    />
                    {errors.start_date && <p className="text-red-500 text-[10px] font-bold ml-4 uppercase">{errors.start_date}</p>}
                </div>
            </div>

            <div className="pt-8 flex justify-between items-center border-t border-neutral-50">
                <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-neutral-300">Investment Total</p>
                    <p className="text-3xl font-black text-[#064E3B] tracking-tighter">{formatPrice(totalPrice)}</p>
                </div>
                <button 
                    type="button" 
                    onClick={nextStep}
                    disabled={!data.start_date}
                    className="px-12 py-5 bg-[#064E3B] text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-emerald-800 transition-all disabled:opacity-20"
                >
                    Next Step
                </button>
            </div>
        </div>
    );
}
