import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import api, { zaglavljeSaTokenom } from './api';
import Navigacija from './components/Navigacija';
import Nekretnine from './pages/Nekretnine';
import DetaljiNekretnine from './pages/DetaljiNekretnine';
import Prijava from './pages/Prijava';
import Registracija from './pages/Registracija';

function App() {
  const [korisnik, setKorisnik] = useState(JSON.parse(localStorage.getItem('korisnik')));
  const navigate = useNavigate();

  function sacuvajPrijavu(podaci) {
    localStorage.setItem('token', podaci.token);
    localStorage.setItem('korisnik', JSON.stringify(podaci.korisnik));
    setKorisnik(podaci.korisnik);
  }

  async function odjaviSe() {
    try {
      await api.post('/odjava', {}, zaglavljeSaTokenom());
    } catch (greskaZahteva) {
      console.log(greskaZahteva.message);
    }
    localStorage.removeItem('token');
    localStorage.removeItem('korisnik');
    setKorisnik(null);
    navigate('/prijava');
  }

  return (
    <div>
      <Navigacija korisnik={korisnik} naOdjavu={odjaviSe} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Nekretnine />} />
          <Route path="/nekretnine/:id" element={<DetaljiNekretnine />} />
          <Route path="/prijava" element={<Prijava naPrijavu={sacuvajPrijavu} />} />
          <Route path="/registracija" element={<Registracija />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
