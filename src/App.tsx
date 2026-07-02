import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Rooms from './components/Rooms';
import Gallery from './components/Gallery';
import InteractiveMap from './components/InteractiveMap';
import BookingWidget from './components/BookingWidget';
import WhatsAppConcierge from './components/WhatsAppConcierge';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Rooms />
      <Gallery />
      <InteractiveMap />
      <BookingWidget />
      <WhatsAppConcierge />
      <Footer />
    </div>
  );
}

export default App;
