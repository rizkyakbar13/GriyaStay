import MainLayout from '@/Layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';

export default function Catalog({ auth, roomTypes }) {
    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const roomImages = {
        'Tipe Melati': 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        'Tipe Mawar': 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    };

    return (
        <MainLayout auth={auth}>
            <Head title="Exclusive Catalog - Griyastay" />
            
            <div className="bg-[#FDFCFB] min-h-screen pt-32 pb-40 relative overflow-hidden">
                {/* Background Accents to match Landing Page */}
                <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-emerald-50 rounded-full blur-[120px] opacity-60"></div>
                <div className="absolute bottom-1/4 -left-20 w-[600px] h-[600px] bg-emerald-100/30 rounded-full blur-[150px] opacity-40"></div>

                <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                    {/* Header Section */}
                    <div className="text-center mb-24 space-y-8">
                        <div className="inline-flex items-center gap-3 px-4 py-2 bg-emerald-50 rounded-2xl border border-emerald-100/50">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                            <h3 className="text-[#064E3B] font-black uppercase tracking-[0.3em] text-[9px]">Exclusive Collection</h3>
                        </div>
                        <h1 className="text-6xl font-bold text-[#064E3B] tracking-tighter italic font-outfit leading-tight">
                            Choose Your <br/>
                            <span className="text-emerald-500 font-serif">Private Space.</span>
                        </h1>
                        <p className="text-neutral-400 text-base font-medium max-w-xl mx-auto leading-relaxed italic">
                            Each unit at Griyastay is designed to provide harmony between modern comfort and visual tranquility.
                        </p>
                    </div>

                    {/* Catalog Grid - Matching Landing Page Style */}
                    <div className="grid md:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto">
                        {roomTypes && roomTypes.map((room) => (
                            <div 
                                key={room.id} 
                                className="group relative flex flex-col bg-white rounded-[3rem] transition-all duration-1000"
                            >
                                {/* Floating Card Effect - Double Layer */}
                                <div className="absolute inset-0 bg-emerald-900/5 rounded-[3rem] blur-2xl group-hover:bg-emerald-900/10 transition-all duration-700 -z-10 translate-y-8"></div>
                                
                                <div className="flex flex-col h-full bg-white rounded-[3rem] overflow-hidden border border-neutral-100 group-hover:border-emerald-200/50 transition-all duration-700 relative z-10">
                                    {/* Image Section */}
                                    <div className="h-72 relative overflow-hidden">
                                        <img 
                                            src={roomImages[room.name] || 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1000&q=80'} 
                                            className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" 
                                            alt={room.name}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                        
                                        <div className="absolute top-6 left-6">
                                            <div className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-xl border border-white/50 text-[9px] font-black uppercase tracking-[0.2em] text-[#064E3B] shadow-xl">
                                                {room.name.includes('Mawar') ? 'LUXURY SUITE' : 'DELUXE ROOM'}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="p-10 space-y-8 flex-grow flex flex-col">
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-2">
                                                <h3 className="text-3xl font-black text-[#064E3B] tracking-tighter font-outfit">{room.name}</h3>
                                                <div className="w-10 h-1 bg-emerald-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700"></div>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-[#064E3B] font-black text-2xl tracking-tighter">{formatPrice(room.base_price)}</span>
                                                <span className="text-[8px] uppercase font-bold text-neutral-400 block tracking-widest mt-1">/ Month</span>
                                            </div>
                                        </div>

                                        {/* Features Grid */}
                                        <div className="min-h-[140px]">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-neutral-300 mb-5">Room Amenities</p>
                                            <div className="grid grid-cols-2 gap-4">
                                                {room.features_json && room.features_json.map((feature, idx) => {
                                                    let icon = null;
                                                    const f = feature.toLowerCase();
                                                    if (f.includes('ac')) icon = <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />;
                                                    else if (f.includes('wi-fi')) icon = <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071a9.5 9.5 0 0113.434 0m-17.678-4.243a14.5 14.5 0 0120.486 0" />;
                                                    else if (f.includes('bed')) icon = <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />;
                                                    else if (f.includes('tv')) icon = <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 4V2m10 2V2M3 8h18m-2 10H5a2 2 0 01-2-2V8a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2zM9 22h6" />;
                                                    else icon = <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />;

                                                    return (
                                                        <div key={idx} className="flex items-center gap-3 group/item">
                                                            <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover/item:bg-emerald-600 group-hover/item:text-white transition-all duration-300">
                                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    {icon}
                                                                </svg>
                                                            </div>
                                                            <span className="text-[10px] font-bold text-neutral-500 group-hover/item:text-[#064E3B] transition-colors">{feature}</span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        <div className="pt-6 mt-auto space-y-4">
                                            <div className="flex items-center justify-between px-2">
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-2 h-2 rounded-full ${room.available_rooms_count > 0 ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></div>
                                                    <span className={`text-[10px] font-black uppercase tracking-widest ${room.available_rooms_count > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                                                        {room.available_rooms_count > 0 ? `${room.available_rooms_count} Units Available` : 'Sold Out'}
                                                    </span>
                                                </div>
                                                <span className="text-[8px] font-bold text-neutral-300 uppercase tracking-widest italic">Real-time Status</span>
                                            </div>

                                            {room.available_rooms_count > 0 ? (
                                                <Link 
                                                    href={route('tenant.booking', { room_type: room.id })} 
                                                    className="w-full py-5 bg-[#064E3B] text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] text-center shadow-2xl shadow-emerald-900/20 hover:bg-emerald-800 transition-all active:scale-95 flex items-center justify-center gap-3"
                                                >
                                                    Initialize Booking
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7-7 7" /></svg>
                                                </Link>
                                            ) : (
                                                <button 
                                                    disabled
                                                    className="w-full py-5 bg-neutral-100 text-neutral-400 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] text-center cursor-not-allowed flex items-center justify-center gap-3 border border-neutral-200"
                                                >
                                                    Sorry, Fully Booked
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
