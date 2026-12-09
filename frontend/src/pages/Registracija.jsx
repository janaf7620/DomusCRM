import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import PoljeZaUnos from '../components/PoljeZaUnos';
import Dugme from '../components/Dugme';

function Registracija() {
  const [ime, setIme] = useState('');
  const [email, setEmail] = useState('');
  const [telefon, setTelefon] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [greskePolja, setGreskePolja] = useState({});
  const [greska, setGreska] = useState('');
  const navigate = useNavigate();

  function proveriPodatke() {
    const noveGreske = {};

    if (!ime) {
      noveGreske.ime = 'Ime je obavezno';
    }
    const formatEmaila = /^\S+@\S+\.\S+$/;
    if (!formatEmaila.test(email)) {
      noveGreske.email = 'Email nije ispravan';
    }
    if (lozinka.length < 6) {
      noveGreske.lozinka = 'Lozinka mora imati najmanje 6 karaktera';
    }

    setGreskePolja(noveGreske);
    return Object.keys(noveGreske).length === 0;
  }

  async function posaljiFormu(e) {
    e.preventDefault();
    setGreska('');

    if (!proveriPodatke()) {
      return;
    }

    try {
      await api.post('/registracija', { ime, email, telefon, lozinka });
      navigate('/prijava');
    } catch (greskaZahteva) {
      setGreska(porukaGreske(greskaZahteva));
    }
  }

  return (
    <div className="form-box">
      <h2>Registracija</h2>
      <form onSubmit={posaljiFormu}>
        <PoljeZaUnos
          labela="Ime i prezime"
          vrednost={ime}
          naPromenu={(e) => setIme(e.target.value)}
          greska={greskePolja.ime}
        />
        <PoljeZaUnos
          labela="Email"
          vrednost={email}
          naPromenu={(e) => setEmail(e.target.value)}
          pomocniTekst="ime@primer.com"
          greska={greskePolja.email}
        />
        <PoljeZaUnos
          labela="Telefon"
          vrednost={telefon}
          naPromenu={(e) => setTelefon(e.target.value)}
          pomocniTekst="06x xxx xxxx"
        />
        <PoljeZaUnos
          labela="Lozinka"
          tip="password"
          vrednost={lozinka}
          naPromenu={(e) => setLozinka(e.target.value)}
          greska={greskePolja.lozinka}
        />
        {greska && <p className="error">{greska}</p>}
        <Dugme tip="submit">Registruj se</Dugme>
      </form>
      <p className="form-note">
        Već imate nalog? <Link to="/prijava">Prijavite se</Link>
      </p>
    </div>
  );
}

export default Registracija;
