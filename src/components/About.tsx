import React from 'react';
import media023 from '../assets/images/media_023.jpg';

import { ArrowRight } from 'lucide-react';

const stats = [
    { value: '5★', label: 'Star Villa Resort' },
    { value: '12', label: 'Private Villas' },
    { value: '200m', label: 'To The Beach' },
    { value: '24h', label: 'Butler Service' },
];

const About = () => (
    <section id="about" className="relative bg-white py-32 px-6 overflow-hidden">
        {/* Subtle Texture Background */}
        <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(#c9a96e 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        {/* Gradient Fade to blend the edges naturally */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none" />

        <div className="relative max-w-7xl mx-auto z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Left: Image Composition */}
                <div className="relative h-full min-h-[500px] flex items-center">
                    <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl" style={{ aspectRatio: '4/5' }}>
                        <img
                            src={media023}
                            alt="Topseavilla Beachfront"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Floating stat card */}
                    <div className="absolute -right-4 md:-right-6 bottom-12 bg-white/95 backdrop-blur-md border border-gray-100 p-6 max-w-[180px] shadow-2xl z-10 rounded-2xl">
                        <div
                            style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
                            className="text-5xl text-[#C9A96E] mb-1"
                        >
                            8.9
                        </div>
                        <div className="text-[10px] tracking-[0.2em] uppercase text-gray-500 font-semibold">Guest Rating</div>
                        <div className="flex gap-1 mt-2">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />
                            ))}
                        </div>
                    </div>

                    {/* Second smaller image */}
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 md:w-48 md:h-48 overflow-hidden border-4 border-white shadow-2xl z-10 rounded-2xl">
                        <img
                            src="/images/media_008.jpg"
                            alt="Villa Pool"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Right: Copy */}
                <div>
                    <span className="block text-[9px] tracking-[0.35em] uppercase text-[#C9A96E] mb-6 font-semibold">
                        Our Story
                    </span>
                    <h2
                        style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, lineHeight: 1 }}
                        className="text-5xl md:text-6xl text-gray-900 mb-8"
                    >
                        Five-Star<br />
                        <span className="italic text-gray-500">Luxury</span><br />
                        Reimagined.
                    </h2>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6 font-light">
                        Nestled between the Gulf of Thailand and lush tropical gardens,
                        Topsea is where the rhythm of the ocean sets the pace for life.
                        Our exclusive collection of beachfront pool villas redefines what it means to
                        experience true five-star luxury.
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed mb-10 font-light">
                        Every detail — from the private infinity pools to the
                        curated world-class dining experiences — has been conceived around one
                        philosophy: absolute coastal serenity, designed just for you.
                    </p>

                    <div className="grid grid-cols-2 gap-6 mb-10">
                        {stats.map((s, i) => (
                            <div key={i} className="border-t border-gray-100 pt-5">
                                <div
                                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
                                    className="text-3xl text-[#C9A96E] mb-1"
                                >
                                    {s.value}
                                </div>
                                <div className="text-[10px] tracking-[0.2em] uppercase text-gray-500 font-semibold">{s.label}</div>
                            </div>
                        ))}
                    </div>

                    <button className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-gray-900 border-b border-gray-200 pb-0.5 hover:text-[#C9A96E] hover:border-[#C9A96E] font-semibold">
                        Read The Full Story <ArrowRight size={11} />
                    </button>
                </div>
            </div>
        </div>
    </section>
);

export default About;
