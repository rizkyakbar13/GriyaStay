import MainLayout from '@/Layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth, roomTypes }) {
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
            <Head title="Griyastay - Exclusive Boarding House" />
            
            {/* HER0 - Minimalist Monochrome */}
            <section id="home" className="relative h-[85vh] flex items-center bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="inline-block px-4 py-1.5 bg-emerald-50 text-[#064E3B] rounded-full text-[10px] font-black uppercase tracking-[0.3em] border border-emerald-100">
                            The Pinnacle of Living
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-[#064E3B] leading-[1.1] tracking-tighter">
                            Exclusivity <br/> 
                            Without <span className="text-emerald-500 italic">Compromise.</span>
                        </h1>
                        <p className="text-neutral-500 text-lg max-w-md leading-relaxed">
                            Griyastay offers a new standard of living for those who value tranquility, cleanliness, and privacy in the heart of the city.
                        </p>
                        <div className="pt-6">
                            <Link href={route('tenant.catalog')} className="px-10 py-4 bg-[#064E3B] text-white font-bold rounded-xl hover:bg-emerald-800 transition-all shadow-2xl shadow-emerald-900/20 text-xs tracking-widest uppercase">
                                Explore Catalog
                            </Link>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute -inset-4 bg-emerald-100/50 rounded-[4rem] -rotate-3 z-0"></div>
                        <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white aspect-square group">
                            <img 
                                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                                alt="Main Interior" 
                                className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 transition-all duration-1000"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* PHILOSOPHY & VISION - Tidy & Premium Layout */}
            <section id="about" className="py-40 bg-[#FDFCFB] relative overflow-hidden">
                {/* Decorative Accents */}
                <div className="absolute -left-20 top-0 w-96 h-96 bg-emerald-50 rounded-full blur-[120px] opacity-60"></div>
                
                <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-24 items-center">
                        {/* Image Side with Premium Framing */}
                        <div className="relative group">
                            <div className="absolute -inset-6 bg-emerald-900/5 rounded-[3rem] rotate-2 transition-transform group-hover:rotate-0 duration-700"></div>
                            <div className="absolute -inset-6 border border-emerald-100/50 rounded-[3rem] -rotate-2 transition-transform group-hover:rotate-0 duration-700"></div>
                            
                            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
                                <img 
                                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                                    alt="Griyastay Philosophy" 
                                    className="w-full aspect-[4/5] object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/40 to-transparent"></div>
                                <div className="absolute bottom-10 left-10 right-10">
                                    <p className="text-white/80 text-[10px] font-black uppercase tracking-[0.4em] mb-2">Since 2024</p>
                                    <p className="text-white text-2xl font-serif italic italic leading-tight">Elevating the standard of boutique living.</p>
                                </div>
                            </div>
                        </div>

                        {/* Content Side - Clean & Structured */}
                        <div className="space-y-12">
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <span className="w-10 h-[1px] bg-emerald-500"></span>
                                    <h3 className="text-[#064E3B] font-black uppercase tracking-[0.4em] text-[10px]">Philosophy & Vision</h3>
                                </div>
                                <h2 className="text-6xl font-bold text-[#064E3B] tracking-tighter leading-[1.1] italic font-outfit">
                                    Creating <br/>
                                    <span className="text-emerald-500 font-serif">Absolute Tranquility.</span>
                                </h2>
                                <p className="text-neutral-500 text-lg leading-relaxed font-medium max-w-xl">
                                    At Griyastay, we believe that a residence is not just about shelter, but about how the space shapes the quality of your life.
                                </p>
                            </div>

                            <div className="grid gap-6">
                                {/* Feature Cards */}
                                <div className="p-8 bg-white rounded-[2rem] border border-neutral-100 shadow-sm hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-500 group/card">
                                    <div className="flex gap-6 items-start">
                                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover/card:bg-[#064E3B] group-hover/card:text-white transition-all duration-500">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                        </div>
                                        <div className="space-y-1">
                                            <h4 className="text-[#064E3B] font-bold text-lg">Security & Privacy</h4>
                                            <p className="text-neutral-400 text-sm leading-relaxed">Modern access systems and a peaceful environment for your peace of mind.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8 bg-white rounded-[2rem] border border-neutral-100 shadow-sm hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-500 group/card">
                                    <div className="flex gap-6 items-start">
                                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover/card:bg-[#064E3B] group-hover/card:text-white transition-all duration-500">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                                        </div>
                                        <div className="space-y-1">
                                            <h4 className="text-[#064E3B] font-bold text-lg">Premium Quality</h4>
                                            <p className="text-neutral-400 text-sm leading-relaxed">Every furniture detail and facility is selected for long-term comfort.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* EXCLUSIVE CATALOG - Minimalist & Smooth Glow */}
            <section id="catalog" className="py-40 bg-white relative overflow-hidden">
                {/* Large Soft Glows */}
                <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-emerald-50 rounded-full blur-[120px] opacity-60"></div>
                <div className="absolute bottom-1/4 -left-20 w-[600px] h-[600px] bg-emerald-100/30 rounded-full blur-[150px] opacity-40"></div>
                
                <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20">
                    <div className="text-center mb-24 space-y-8">
                        <div className="inline-flex items-center gap-3 px-4 py-2 bg-emerald-50 rounded-2xl border border-emerald-100/50">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                            <h3 className="text-[#064E3B] font-black uppercase tracking-[0.3em] text-[9px]">Exclusive Collection</h3>
                        </div>
                        <h2 className="text-6xl font-bold text-[#064E3B] tracking-tighter italic font-outfit leading-tight">
                            Choose Your <br/>
                            <span className="text-emerald-500 font-serif">Private Space.</span>
                        </h2>
                        <p className="text-neutral-400 text-base font-medium max-w-xl mx-auto leading-relaxed">Each unit at Griyastay is designed to provide harmony between modern comfort and visual tranquility.</p>
                    </div>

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

                                        {/* Features Grid - Fixed Height for alignment */}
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

                                            <Link 
                                                href={auth?.user ? (room.available_rooms_count > 0 ? route('tenant.booking', { room_type: room.id }) : '#') : route('login')} 
                                                className={`w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] text-center shadow-2xl transition-all flex items-center justify-center gap-3 ${
                                                    room.available_rooms_count > 0 
                                                    ? 'bg-[#064E3B] text-white shadow-emerald-900/20 hover:bg-emerald-800 active:scale-95' 
                                                    : 'bg-neutral-100 text-neutral-400 cursor-not-allowed border border-neutral-200 shadow-none'
                                                }`}
                                            >
                                                {room.available_rooms_count > 0 ? 'Booking Now' : 'Fully Booked'}
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    {room.available_rooms_count > 0 
                                                        ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7-7 7" />
                                                        : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636" />
                                                    }
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* SUPPORT & INQUIRY SECTION */}
            <section id="support" className="py-40 bg-neutral-50 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl -mr-48 -mt-48"></div>
                <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-10">
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-[2px] bg-emerald-500"></div>
                                    <h3 className="text-[#064E3B] font-black uppercase tracking-[0.4em] text-[10px]">Support & Inquiries</h3>
                                </div>
                                <h2 className="text-5xl font-bold text-[#064E3B] tracking-tighter italic">
                                    Any Questions? <br/>
                                    <span className="text-emerald-500 font-serif">We Are Here to Help.</span>
                                </h2>
                                <p className="text-neutral-500 text-lg leading-relaxed font-medium">
                                    Are you a prospective resident looking to ask about room availability, or an active tenant in need of technical assistance? Contact our team now.
                                </p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="p-8 bg-white rounded-3xl border border-neutral-100 shadow-sm hover:shadow-xl transition-all group">
                                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                                    </div>
                                    <h4 className="font-bold text-[#064E3B] mb-2">Check Availability</h4>
                                    <p className="text-xs text-neutral-400 mb-6 font-medium">Ask for available room slots directly to the admin via WhatsApp.</p>
                                    <a 
                                        href="https://wa.me/6281234567890?text=Hello%20Admin%20Griyastay,%20I'm%20inquiring%20about%20room%20availability..." 
                                        target="_blank"
                                        className="text-[10px] font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-700 flex items-center gap-2"
                                    >
                                        Chat Now <span>→</span>
                                    </a>
                                </div>

                                <div className="p-8 bg-white rounded-3xl border border-neutral-100 shadow-sm hover:shadow-xl transition-all group">
                                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                                    </div>
                                    <h4 className="font-bold text-[#064E3B] mb-2">Support Center</h4>
                                    <p className="text-xs text-neutral-400 mb-6 font-medium">Specialized helpdesk service for registered tenants.</p>
                                    <Link 
                                        href={auth?.user ? route('tenant.helpdesk') : route('login')}
                                        className="text-[10px] font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-700 flex items-center gap-2"
                                    >
                                        Send Message <span>→</span>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="relative group">
                            <div className="absolute -inset-6 bg-emerald-900/5 rounded-[4rem] rotate-3 -z-10 group-hover:rotate-0 transition-transform duration-1000"></div>
                            <div className="rounded-[3.5rem] overflow-hidden shadow-2xl border-4 border-white aspect-video relative">
                                <img 
                                    src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                                    alt="Customer Support" 
                                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/40 to-transparent"></div>
                                <div className="absolute bottom-8 left-8 flex items-center gap-4">
                                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                                    <span className="text-white text-[10px] font-black uppercase tracking-widest">Admin Online: 08:00 - 20:00</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
