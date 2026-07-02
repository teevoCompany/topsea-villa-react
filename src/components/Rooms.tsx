import React, { useState } from 'react';
import { Users, Maximize2, Waves, Check, X, ArrowRight } from 'lucide-react';
import media041 from '../assets/images/media_041.jpg';
import media048 from '../assets/images/media_048.jpg';
import media026 from '../assets/images/media_026.jpg';
import media014 from '../assets/images/media_014.jpg';
import image012 from '../assets/images/image_012.jpg';
import gardenWebp from '../assets/images/garden.webp';
import media038 from '../assets/images/media_038.jpg';
import image001 from '../assets/images/image_001.jpg';

const rooms = [
 {
 id: 'villa-a',
 title: "Villa A",
 subtitle: "Beachfront Suite",
 detail: "2 Bedrooms · Private Pool",
 img: image001,
 desc: "A stunning beachfront sanctuary offering direct access to the Gulf of Thailand. Wake up to panoramic sea views from your private pool terrace.",
 size: "180 SQM",
 guests: 4,
 beds: "1 King + 1 Twin",
 priceFrom: "$320",
 amenities: [
 "Private infinity pool","Direct beach access","Ocean view terrace",
 "King-size bed","Outdoor rain shower","Full air conditioning",
 "Smart TV & sound system","Minibar & espresso machine","24h butler service"
 ],
 badge: "Beachfront",
 badgeColor: "#C9A96E"
 },
 {
 id: 'villa-b',
 title: "Villa B",
 subtitle: "Garden Pool Villa",
 detail: "3 Bedrooms · Private Pool",
 img: gardenWebp,
 desc: "Nestled within lush tropical gardens, this expansive villa is designed for families and intimate gatherings. Three spacious bedrooms surround a shimmering private pool.",
 size: "240 SQM",
 guests: 6,
 beds: "2 King + 1 Twin",
 priceFrom: "$480",
 amenities: [
 "Private pool with sala","Tropical garden setting","Fully equipped kitchen",
 "Dining room (8 seats)","Outdoor BBQ area","Home cinema system",
 "Kids play area","3 en-suite bathrooms","Airport transfer included"
 ],
 badge: "Family Favourite",
 badgeColor: "#C9A96E"
 },
 {
 id: 'villa-c',
 title: "Villa C",
 subtitle: "Ocean View Estate",
 detail: "4 Bedrooms · Pool & Jacuzzi",
 img: media038,
 desc: "The crown jewel of Topsea. A palatial estate commanding sweeping 180° ocean views from every room, with a private infinity pool and dedicated villa host.",
 size: "380 SQM",
 guests: 8,
 beds: "3 King + 1 Twin",
 priceFrom: "$780",
 amenities: [
 "Infinity pool & Jacuzzi","180° panoramic ocean views","Dedicated villa host",
 "Private gym & yoga deck","Wine cellar","Gourmet chef on request",
 "Speedboat day trips","4 luxury en-suites","Helipad access"
 ],
 badge: "Most Luxurious",
 badgeColor: "#C9A96E"
 },
 {
 id: 'villa-d',
 title: "Villa D",
 subtitle: "Deluxe Pool Suite",
 detail: "1 Bedroom · Pool Access",
 img: image012,
 desc: "An elegant retreat for the discerning solo traveller or couple, with seamless indoor-outdoor living and access to the resort's central infinity pool.",
 size: "95 SQM",
 guests: 2,
 beds: "1 King Bed",
 priceFrom: "$185",
 amenities: [
 "Resort infinity pool access","Private garden terrace","King-size bed",
 "Rainfall shower & bathtub","Nespresso machine","Pillow menu",
 "In-room dining available","Bluetooth sound system","Daily housekeeping"
 ],
 badge: "Best Value",
 badgeColor: "#C9A96E"
 }
];

const Rooms = () => {
 const [selected, setSelected] = useState<typeof rooms[0] | null>(null);

 return (
 <section id="villas" className="relative bg-[#FAFAFA] py-32 overflow-hidden">
 {/* Abstract Overlapping Dots Texture */}
 <div 
 className="absolute inset-0 opacity-80" 
 style={{ 
 backgroundImage: 'radial-gradient(circle, #d1d5db 1px, transparent 1.5px), radial-gradient(circle, #d1d5db 1px, transparent 1.5px)', 
 backgroundSize: '24px 24px', 
 backgroundPosition: '0 0, 12px 12px' 
 }}
 />
 {/* Gradient Fade */}
 <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFA] via-transparent to-[#FAFAFA] opacity-100 pointer-events-none" />
 
 <div className="relative max-w-7xl mx-auto px-6 z-10">

 {/* Header */}
 <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
 <div>
 <span className="block text-[9px] tracking-[0.35em] uppercase text-[#C9A96E] mb-5 font-semibold">
 Our Villas &amp; Suites
 </span>
 <h2
 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, lineHeight: 0.9 }}
 className="text-5xl md:text-7xl text-gray-900"
 >
 Exclusive<br />
 <span className="italic text-gray-500">Sanctuaries</span>
 </h2>
 </div>
 <p className="text-sm text-gray-500 max-w-xs leading-relaxed font-light text-right">
 Every beachfront villa is a private world — designed around the rhythm of the ocean and the art of five-star luxury.
 </p>
 </div>

 {/* Grid: 2 column */}
 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
 {rooms.map((room) => (
 <div
 key={room.id}
 className="group cursor-pointer bg-white border border-gray-200 shadow-xl shadow-gray-900/5 hover:shadow-2xl hover:shadow-gray-900/15 rounded-2xl overflow-hidden transition-shadow duration-500"
 onClick={() => setSelected(room)}
 >
 {/* Image */}
 <div className="relative overflow-hidden aspect-[16/10]">
 <img
 src={room.img}
 alt={room.title}
 className="w-full h-full object-cover group-"
 />
 
 {/* Badge */}
 <div
 className="absolute top-5 left-5 px-3 py-1.5 text-[9px] tracking-[0.2em] uppercase font-medium shadow-sm bg-[#C9A96E] text-white rounded-sm"
 >
 {room.badge}
 </div>

 {/* Price */}
 <div className="absolute bottom-5 right-5 bg-white/95 backdrop-blur-sm px-4 py-2 text-right rounded-sm shadow-sm">
 <div className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold">From</div>
 <div
 style={{ fontFamily: 'Cormorant Garamond, serif' }}
 className="text-2xl text-gray-900"
 >
 {room.priceFrom}{' '}
 <span className="text-xs font-light text-gray-500">/ night</span>
 </div>
 </div>
 </div>

 {/* Info */}
 <div className="p-8">
 <div className="flex justify-between items-start mb-4">
 <div>
 <div
 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
 className="text-3xl text-gray-900 mb-1"
 >
 {room.title} <span className="italic text-gray-500">{room.subtitle}</span>
 </div>
 <div className="text-[10px] tracking-[0.2em] uppercase text-[#C9A96E] font-semibold">{room.detail}</div>
 </div>
 <span className="text-[9px] tracking-widest uppercase text-[#C9A96E] border border-[#C9A96E]/30 px-2 py-1 whitespace-nowrap bg-orange-50/30 rounded-sm">
 {room.size}
 </span>
 </div>

 {/* Stats */}
 <div className="flex gap-6 mb-5 pb-5 border-b border-gray-100">
 <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
 <Users size={13} className="text-gray-400" />
 <span>Up to {room.guests}</span>
 </div>
 <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
 <Maximize2 size={13} className="text-gray-400" />
 <span>{room.beds}</span>
 </div>
 <div className="flex items-center gap-2 text-xs text-[#C9A96E] font-medium">
 <Waves size={13} />
 <span>Private Pool</span>
 </div>
 </div>

 <p className="text-sm text-gray-500 font-light leading-relaxed mb-6 line-clamp-2">
 {room.desc}
 </p>

 <button className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-gray-900 font-semibold border-b border-gray-200 pb-0.5 hover:text-[#C9A96E] hover:border-[#C9A96E] ">
 View Details <ArrowRight size={11} />
 </button>
 </div>
 </div>
 ))}
 </div>

 {/* Direct Booking CTA */}
 <div className="mt-12 bg-[#C9A96E]/10 border border-[#C9A96E]/20 rounded-2xl p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
 <div>
 <p className="text-[9px] tracking-[0.35em] uppercase text-[#C9A96E] mb-2 font-bold">Exclusive Direct Booking</p>
 <h3
 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
 className="text-4xl text-gray-900"
 >
 Book Direct &amp; Save Up to 20%
 </h3>
 <p className="text-sm text-gray-600 mt-2 font-medium">
 Best rate guarantee · No OTA fees · Complimentary welcome amenity
 </p>
 </div>
 <a
 href="#booking"
 className="flex-shrink-0 bg-[#C9A96E] text-white text-xs tracking-[0.25em] uppercase font-bold px-10 py-4 hover:bg-[#E8D5A3] rounded-xl shadow-lg shadow-[#C9A96E]/20"
 >
 Reserve Now
 </a>
 </div>
 </div>

 {selected && (
 <div
 className="fixed inset-0 z-50 flex items-center justify-center p-4"
 style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)' }}
 onClick={() => setSelected(null)}
 >
 <div
 className="bg-white rounded-2xl border border-gray-100 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
 onClick={e => e.stopPropagation()}
 >
 {/* Image */}
 <div className="relative h-64 overflow-hidden">
 <img
 src={selected.img}
 alt={selected.title}
 className="w-full h-full object-cover"
 />
 <button
 onClick={() => setSelected(null)}
 className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md text-gray-900 hover:bg-white flex items-center justify-center shadow-sm"
 >
 <X size={16} />
 </button>
 </div>

 {/* Content */}
 <div className="p-8">
 <div className="mb-8">
 <h3
 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
 className="text-4xl text-gray-900 mb-1"
 >
 {selected.title} <span className="italic text-gray-500">{selected.subtitle}</span>
 </h3>
 <p className="text-[10px] tracking-[0.2em] uppercase text-[#C9A96E] font-semibold">{selected.detail}</p>
 </div>

 <div className="grid grid-cols-3 gap-4 mb-8 pb-8 border-b border-gray-100">
 {[
 { val: selected.size, lbl: 'Villa Size' },
 { val: String(selected.guests), lbl: 'Max Guests' },
 { val: selected.priceFrom, lbl: 'Per Night From' },
 ].map((s, i) => (
 <div key={i} className="text-center">
 <div
 style={{ fontFamily: 'Cormorant Garamond, serif' }}
 className="text-3xl text-gray-900 mb-1"
 >{s.val}</div>
 <div className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold">{s.lbl}</div>
 </div>
 ))}
 </div>

 <p className="text-sm text-gray-600 font-light leading-relaxed mb-8">{selected.desc}</p>

 <p className="text-[9px] tracking-[0.3em] uppercase text-gray-900 font-bold mb-4">Villa Amenities</p>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
 {selected.amenities.map((a, i) => (
 <div key={i} className="flex items-center gap-3 text-sm text-gray-600 font-light">
 <Check size={12} className="text-[#C9A96E] flex-shrink-0" />
 {a}
 </div>
 ))}
 </div>

 <div className="flex gap-3">
 <a
 href="#booking"
 onClick={() => setSelected(null)}
 className="flex-1 bg-[#C9A96E] text-white text-xs tracking-[0.2em] uppercase font-bold py-4 rounded-xl text-center hover:bg-[#E8D5A3] shadow-lg shadow-[#C9A96E]/20"
 >
 Book This Villa
 </a>
 <a
 href="https://www.agoda.com/en-ca/top-sea-villa-h52559537/hotel/phetchaburi-th.html"
 target="_blank"
 rel="noreferrer"
 className="flex-1 border border-gray-200 text-gray-600 text-xs tracking-[0.2em] uppercase font-bold py-4 rounded-xl text-center hover:bg-gray-50 "
 >
 Check Agoda Rates
 </a>
 </div>
 </div>
 </div>
 </div>
 )}
 </section>
 );
};

export default Rooms;
