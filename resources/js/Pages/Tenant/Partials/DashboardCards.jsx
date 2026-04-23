import { Link } from '@inertiajs/react';

export default function DashboardCards() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Support Center - Secondary Action */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mb-6 text-emerald-600">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path>
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Support Center</h3>
                <p className="text-sm text-gray-500 mb-8 leading-relaxed flex-1">
                    Report technical issues or facility complaints directly from your console.
                </p>
                <Link 
                    href={route('tenant.helpdesk')} 
                    className="w-full py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs uppercase tracking-widest text-center transition-all active:scale-95"
                >
                    Submit Report
                </Link>
            </div>

            {/* Billing & Finance - Primary Action (Focal Point) */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col h-full ring-2 ring-emerald-600/5">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mb-6 text-emerald-600">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Billing & Finance</h3>
                <p className="text-sm text-gray-500 mb-8 leading-relaxed flex-1">
                    Monitor monthly payment status and upload transfer proofs for verification.
                </p>
                <Link 
                    href={route('tenant.finance')} 
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs uppercase tracking-widest text-center transition-all shadow-lg shadow-emerald-600/20 active:scale-95"
                >
                    Check Bills
                </Link>
            </div>

            {/* Unit Overview - Secondary Action */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mb-6 text-emerald-600">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Unit Overview</h3>
                <p className="text-sm text-gray-500 mb-8 leading-relaxed flex-1">
                    View your room facility details and check your active rental period status.
                </p>
                <Link 
                    href={route('tenant.unit_info')} 
                    className="w-full py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs uppercase tracking-widest text-center transition-all active:scale-95"
                >
                    Residence Info
                </Link>
            </div>

        </div>
    );
}
