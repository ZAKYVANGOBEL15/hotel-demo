import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Reservation from './components/Reservation';
import Footer from './components/Footer';

function App() {
  const config = {
    whatsappNumber: '62895402945495',
    googleSheetsUrl: 'https://script.google.com/macros/s/AKfycbysuPOaZoxr62FJlSjSuKlQPErA1xAr4HklQ2r25YaJI4axjceO9389jvSdO4UwFQtA_w/exec'
  };

  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    checkIn: '',
    checkOut: '',
    roomType: 'Suite Presidential',
    guests: '2',
    notes: ''
  });

  const handleSelectRoom = (roomName) => {
    setFormData((prev) => ({ ...prev, roomType: roomName }));
    const element = document.getElementById('reservation');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-white selection:text-black font-sans relative">
      <Navbar />
      <Hero />
      <Rooms onSelectRoom={handleSelectRoom} />
      <Amenities />
      <Reservation formData={formData} setFormData={setFormData} config={config} />
      <Footer />
    </div>
  );
}

export default App;
