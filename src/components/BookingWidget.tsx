import React, { useState } from 'react';

import { Calendar, Users, Bed, ArrowRight } from 'lucide-react';

const BookingWidget = () => {
 const [form, setForm] = useState({
 checkIn: '',
 checkOut: '',
 adults: '2',
 children: '0',
 villa: 'any',
 });
 const [submitted, setSubmitted] = useState(false);

 const handle = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

 const submit = (e: React.FormEvent) => {
 e.preventDefault();
 setSubmitted(true);
 setTimeout(() => setSubmitted(false), 4000);
 };

 return (
 <section id="booking" className="bg-gray-50 py-32 px-6">
 <div className="max-w-5xl mx-auto">

 {/* Header */}
 <div className="text-center mb-16">
 <span className="block text-[9px] tracking-[0.35em] uppercase text-[#C9A96E] mb-5">
 Reserve Your Stay
 </span>
 <h2
 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, lineHeight: 1 }}
 className="text-5xl md:text-6xl text-gray-900 mb-6"
 >
 Book Direct,<br />
 <span className="italic text-gray-500">Save More.</span>
 </h2>
 <p className="text-sm text-gray-600 max-w-md mx-auto font-light leading-relaxed">
 Reserve directly with us for the best rate guaranteed, complimentary welcome amenity, and zero booking fees.
 </p>
 </div>

 {/* Form Card */}
 <div
 className="bg-white/80 backdrop-blur-xl p-10 shadow-2xl rounded-2xl"
 >
 <form onSubmit={submit}>
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">

 {/* Check In */}
 <div className="space-y-2">
 <label className="flex items-center gap-2 text-[9px] tracking-[0.25em] uppercase text-[#C9A96E]">
 <Calendar size={11} /> Check In
 </label>
 <input
 type="date"
 value={form.checkIn}
 onChange={e => handle('checkIn', e.target.value)}
 required
 className="w-full bg-transparent border-b border-gray-200 text-gray-900 text-lg px-0 py-3 outline-none focus:border-[#C9A96E] rounded-none"
 />
 </div>

 {/* Check Out */}
 <div className="space-y-2">
 <label className="flex items-center gap-2 text-[9px] tracking-[0.25em] uppercase text-[#C9A96E]">
 <Calendar size={11} /> Check Out
 </label>
 <input
 type="date"
 value={form.checkOut}
 onChange={e => handle('checkOut', e.target.value)}
 required
 className="w-full bg-transparent border-b border-gray-200 text-gray-900 text-lg px-0 py-3 outline-none focus:border-[#C9A96E] rounded-none"
 />
 </div>

 {/* Adults */}
 <div className="space-y-2">
 <label className="flex items-center gap-2 text-[9px] tracking-[0.25em] uppercase text-[#C9A96E]">
 <Users size={11} /> Adults
 </label>
 <select
 value={form.adults}
 onChange={e => handle('adults', e.target.value)}
 className="w-full bg-transparent border-b border-gray-200 text-gray-900 text-lg px-0 py-3 outline-none focus:border-[#C9A96E] rounded-none"
 >
 {['1','2','3','4','5','6','7','8'].map(n => (
 <option key={n} value={n}>{n} Adult{n !== '1' ? 's' : ''}</option>
 ))}
 </select>
 </div>

 {/* Children */}
 <div className="space-y-2">
 <label className="flex items-center gap-2 text-[9px] tracking-[0.25em] uppercase text-[#C9A96E]">
 <Users size={11} /> Children
 </label>
 <select
 value={form.children}
 onChange={e => handle('children', e.target.value)}
 className="w-full bg-transparent border-b border-gray-200 text-gray-900 text-lg px-0 py-3 outline-none focus:border-[#C9A96E] rounded-none"
 >
 {['0','1','2','3','4'].map(n => (
 <option key={n} value={n}>{n} {n === '1' ? 'Child' : 'Children'}</option>
 ))}
 </select>
 </div>

 {/* Villa */}
 <div className="space-y-2 md:col-span-2">
 <label className="flex items-center gap-2 text-[9px] tracking-[0.25em] uppercase text-[#C9A96E]">
 <Bed size={11} /> Select Villa
 </label>
 <select
 value={form.villa}
 onChange={e => handle('villa', e.target.value)}
 className="w-full bg-transparent border-b border-gray-200 text-gray-900 text-lg px-0 py-3 outline-none focus:border-[#C9A96E] rounded-none"
 >
 <option value="any">Any Available Villa</option>
 <option value="villa-a">Villa A – Beachfront Suite (2BD, $320/night)</option>
 <option value="villa-b">Villa B – Garden Pool Villa (3BD, $480/night)</option>
 <option value="villa-c">Villa C – Ocean View Estate (4BD, $780/night)</option>
 <option value="villa-d">Villa D – Deluxe Pool Suite (1BD, $185/night)</option>
 </select>
 </div>
 </div>

 {/* Submit */}
 {submitted ? (
 <div className="glass-gold px-8 py-4 text-center text-sm text-[#C9A96E] font-light tracking-wide">
 ✓ Request received. Our team will contact you within 4 hours.
 </div>
 ) : (
 <button
 type="submit"
 className="w-full flex items-center justify-center gap-3 bg-[#C9A96E] hover:bg-[#E8D5A3] text-white font-bold text-xs tracking-[0.25em] uppercase py-4 rounded-xl shadow-lg shadow-[#C9A96E]/20"
 >
 Check Availability <ArrowRight size={14} />
 </button>
 )}
 </form>

 {/* Trust signals */}
 <div className="mt-8 pt-8 border-t border-gray-100 flex flex-wrap justify-center gap-8 text-[9px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
 {['Best Rate Guaranteed','Free Cancellation (7 days)','No Booking Fees','Secure Payment'].map(t => (
 <span key={t} className="flex items-center gap-1.5">
 <span className="w-1 h-1 rounded-full bg-[#C9A96E]" />
 {t}
 </span>
 ))}
 </div>
 </div>
 </div>
 </section>
 );
};

export default BookingWidget;
