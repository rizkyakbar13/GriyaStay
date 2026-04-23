export default function Step3Payment({ data, setData, totalPrice, prevStep, processing, errors, formatPrice }) {
    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="p-12 bg-neutral-50 rounded-[3rem] border-2 border-dashed border-neutral-200 text-center space-y-8">
                <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center mx-auto text-emerald-600 shadow-xl border border-neutral-100">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                </div>
                <div className="space-y-3">
                    <h3 className="text-2xl font-black text-[#064E3B] tracking-tight">Payment Instructions</h3>
                    <p className="text-sm text-neutral-400 font-medium max-w-sm mx-auto leading-relaxed">
                        Please transfer a total of <span className="text-[#064E3B] font-black">{formatPrice(totalPrice)}</span> to the account <span className="font-bold">BCA 883-049-2332</span> a/n Griyastay Management.
                    </p>
                </div>

                <div className="pt-4 text-left">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 ml-4 mb-3 block text-center">Upload Transfer Proof</label>
                    <input 
                        type="file" 
                        onChange={e => setData('receipt', e.target.files[0])}
                        className="block w-full text-[10px] text-neutral-400 file:mr-6 file:py-4 file:px-10 file:rounded-2xl file:border-0 file:text-[10px] file:font-black file:bg-[#064E3B] file:text-white hover:file:bg-emerald-800 transition-all cursor-pointer" 
                    />
                    {errors.receipt && <p className="text-red-500 text-[10px] font-bold mt-4 uppercase text-center">{errors.receipt}</p>}
                </div>
            </div>

            <div className="pt-8 flex gap-6">
                <button type="button" onClick={prevStep} className="flex-1 py-5 border-2 border-neutral-100 text-neutral-300 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-neutral-50 transition-all">Back</button>
                <button 
                    type="submit" 
                    disabled={processing || !data.receipt}
                    className="flex-[2] py-5 bg-emerald-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-emerald-600 transition-all disabled:opacity-50 active:scale-95"
                >
                    {processing ? 'Processing...' : 'Finalize Booking'}
                </button>
            </div>
        </div>
    );
}
