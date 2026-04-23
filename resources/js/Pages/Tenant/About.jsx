import MainLayout from '@/Layouts/MainLayout';
import { Head } from '@inertiajs/react';

export default function About({ auth }) {
    return (
        <MainLayout auth={auth}>
            <Head title="About Griyastay - Griya Rahayu Exclusive Residency" />
            
            <div className="bg-[#FDFCFB] min-h-screen pt-32 pb-40 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
                    {/* Background Decorative Text */}
                    <div className="absolute top-0 right-0 text-[180px] font-black text-emerald-900/5 select-none -mr-40 -mt-20 leading-none">
                        GRIYASTAY
                    </div>

                    <div className="grid lg:grid-cols-2 gap-32 items-center relative z-10">
                        <div className="space-y-12">
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <span className="w-12 h-[1px] bg-emerald-500"></span>
                                    <h3 className="text-[#064E3B] font-black uppercase tracking-[0.5em] text-[10px]">Philosophy & Vision</h3>
                                </div>
                                <h1 className="text-7xl font-black text-[#064E3B] tracking-tighter italic font-outfit leading-[0.9]">
                                    Residence <br/>
                                    <span className="text-emerald-500 font-serif not-italic">Griya Rahayu.</span>
                                </h1>
                                <p className="text-neutral-500 text-xl font-medium leading-relaxed max-w-xl">
                                    Griyastay exists as a manifestation of boutique living comfort. Originating from Griya Rahayu, we are committed to redefining the standards of exclusive, secure, and harmonious residency amidst the city's hustle and bustle.
                                </p>
                            </div>

                            <div className="space-y-10">
                                <div className="flex gap-8 group">
                                    <div className="text-6xl font-serif text-emerald-100 group-hover:text-emerald-500 transition-colors duration-700">01</div>
                                    <div className="space-y-2 pt-4">
                                        <h4 className="text-2xl font-black text-[#064E3B] tracking-tight uppercase">Core Vision</h4>
                                        <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">To be the number one provider of boutique boarding houses that prioritize high privacy and hotel-class facilities for young professionals.</p>
                                    </div>
                                </div>
                                <div className="flex gap-8 group">
                                    <div className="text-6xl font-serif text-emerald-100 group-hover:text-emerald-500 transition-colors duration-700">02</div>
                                    <div className="space-y-2 pt-4">
                                        <h4 className="text-2xl font-black text-[#064E3B] tracking-tight uppercase">Service Mission</h4>
                                        <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">Providing maximum cleanliness standards, 24-hour security with modern access systems, and a responsive helpdesk for every concern.</p>
                                    </div>
                                </div>
                                <div className="flex gap-8 group">
                                    <div className="text-6xl font-serif text-emerald-100 group-hover:text-emerald-500 transition-colors duration-700">03</div>
                                    <div className="space-y-2 pt-4">
                                        <h4 className="text-2xl font-black text-[#064E3B] tracking-tight uppercase">Warmth Values</h4>
                                        <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">Despite being exclusive, we maintain familial values and the comfort of being at home (a home away from home).</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute -inset-10 bg-emerald-50 rounded-[4rem] -rotate-3 -z-10"></div>
                            <div className="relative aspect-[3/4] rounded-[3.5rem] overflow-hidden shadow-2xl border-8 border-white group">
                                <img 
                                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80" 
                                    alt="Interior Design Griyastay" 
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-[#064E3B]/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                            </div>
                            
                            {/* Floating Branding */}
                            <div className="absolute -bottom-10 -right-10 bg-white p-10 rounded-[2.5rem] shadow-2xl border border-neutral-100 space-y-2 text-right">
                                <p className="text-3xl font-black text-[#064E3B] font-serif italic">Est. 2024</p>
                                <p className="text-[10px] font-black uppercase tracking-widest text-neutral-300 leading-tight">Premium Living <br/> Experience</p>
                            </div>
                        </div>
                    </div>

                    {/* Team/Brand Section */}
                    <div className="mt-60 grid md:grid-cols-3 gap-16 border-t border-neutral-100 pt-24">
                        <div className="space-y-4">
                            <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500">Griya Rahayu Landlady</h5>
                            <p className="text-neutral-600 font-medium text-lg leading-relaxed italic">"Every corner of Griyastay is designed to provide peace for its residents. We want you to feel truly at home."</p>
                            <p className="text-[#064E3B] font-bold uppercase tracking-widest text-[10px]">Management Team</p>
                        </div>
                        <div className="md:col-span-2 grid grid-cols-2 gap-12">
                            <div className="space-y-4">
                                <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-300">Strategic Location</h5>
                                <p className="text-neutral-500 text-sm font-medium">Jl. Exclusive No. 1, South Jakarta. Close to office centers and major public facilities while ensuring a peaceful environment.</p>
                            </div>
                            <div className="space-y-4">
                                <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-300">Service Standards</h5>
                                <p className="text-neutral-500 text-sm font-medium">Weekly cleaning services, 24-hour CCTV security, and Smart Key door access for your comfort and privacy.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
