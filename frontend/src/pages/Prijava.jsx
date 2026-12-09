import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import PoljeZaUnos from '../components/PoljeZaUnos';
import Dugme from '../components/Dugme';

function Prijava({ naPrijavu }) {
  const [email, setEmail] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [greska, setGreska] = useState('');
  const navigate = useNavigate();

  async function posaljiFormu(e) {
    e.preventDefault();
    setGreska('');

    if (!email || !lozinka) {
      setGreska('Unesite email i lozinku');
      return;
    }

    try {
      const odgovor = await api.post('/prijava', { email, lozinka });
      naPrijavu(odgovor.data);
      navigate('/');
    } catch (greskaZahteva) {
      setGreska(porukaGreske(greskaZahteva));
    }
  }

  return (
    <div className="form-box">
      <h2>Prijava</h2>
      <form onSubmit={posaljiFormu}>
        <PoljeZaUnos
          labela="Email"
          tip="email"
          vrednost={email}
          naPromenu={(e) => setEmail(e.target.value)}
          pomocniTekst="ime@primer.com"
        />
        <PoljeZaUnos
          labela="Lozinka"
          tip="password"
          vrednost={lozinka}
          naPromenu={(e) => setLozinka(e.target.value)}
        />
        {greska && <p className="error">{greska}</p>}
        <Dugme tip="submit">Prijavi se</Dugme>
      </form>
      <p className="form-note">
        Nemate nalog? <Link to="/registracija">Registrujte se</Link>
      </p>
    </div>
  );
}

export default Prijava;
