import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import KarticaNekretnine from '../components/KarticaNekretnine';
import PoljeZaUnos from '../components/PoljeZaUnos';
import Dugme from '../components/Dugme';

function Nekretnine() {
  const [nekretnine, setNekretnine] = useState([]);
  const [tipovi, setTipovi] = useState([]);
  const [grad, setGrad] = useState('');
  const [tipId, setTipId] = useState('');
  const [cenaOd, setCenaOd] = useState('');
  const [cenaDo, setCenaDo] = useState('');
  const [sortiranje, setSortiranje] = useState('');
  const [greska, setGreska] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    ucitajPodatke();
  }, []);

  async function ucitajPodatke() {
    try {
      const odgovorNekretnine = await api.get('/nekretnine');
      const odgovorTipovi = await api.get('/tipovi-nekretnina');
      setNekretnine(odgovorNekretnine.data);
      setTipovi(odgovorTipovi.data);
    } catch (greskaZahteva) {
      setGreska(porukaGreske(greskaZahteva));
    }
  }

  function ponistiFiltere() {
    setGrad('');
    setTipId('');
    setCenaOd('');
    setCenaDo('');
    setSortiranje('');
  }

  const filtrirane = nekretnine.filter((n) => {
    if (grad && !n.grad.toLowerCase().includes(grad.toLowerCase())) {
      return false;
    }
    if (tipId && n.tipId !== Number(tipId)) {
      return false;
    }
    if (cenaOd && n.cena < Number(cenaOd)) {
      return false;
    }
    if (cenaDo && n.cena > Number(cenaDo)) {
      return false;
    }
    return true;
  });

  if (sortiranje === 'cenaRastuce') {
    filtrirane.sort((a, b) => a.cena - b.cena);
  }
  if (sortiranje === 'cenaOpadajuce') {
    filtrirane.sort((a, b) => b.cena - a.cena);
  }
  if (sortiranje === 'povrsinaRastuce') {
    filtrirane.sort((a, b) => a.povrsina - b.povrsina);
  }
  if (sortiranje === 'povrsinaOpadajuce') {
    filtrirane.sort((a, b) => b.povrsina - a.povrsina);
  }

  return (
    <div>
      <h1>Ponuda nekretnina</h1>
      <p className="subtitle">Pronađite stan, kuću ili poslovni prostor i zakažite razgledanje.</p>

      <div className="filters">
        <PoljeZaUnos
          labela="Grad"
          vrednost={grad}
          naPromenu={(e) => setGrad(e.target.value)}
          pomocniTekst="npr. Beograd"
        />
        <div className="input-field">
          <label>Tip</label>
          <select value={tipId} onChange={(e) => setTipId(e.target.value)}>
            <option value="">Svi tipovi</option>
            {tipovi.map((t) => (
              <option key={t.id} value={t.id}>
                {t.naziv}
              </option>
            ))}
          </select>
        </div>
        <PoljeZaUnos
          labela="Cena od (€)"
          tip="number"
          vrednost={cenaOd}
          naPromenu={(e) => setCenaOd(e.target.value)}
        />
        <PoljeZaUnos
          labela="Cena do (€)"
          tip="number"
          vrednost={cenaDo}
          naPromenu={(e) => setCenaDo(e.target.value)}
        />
        <div className="input-field">
          <label>Sortiraj</label>
          <select value={sortiranje} onChange={(e) => setSortiranje(e.target.value)}>
            <option value="">Najnovije</option>
            <option value="cenaRastuce">Cena rastuće</option>
            <option value="cenaOpadajuce">Cena opadajuće</option>
            <option value="povrsinaRastuce">Površina rastuće</option>
            <option value="povrsinaOpadajuce">Površina opadajuće</option>
          </select>
        </div>
        <Dugme izgled="sporedno" naKlik={ponistiFiltere}>
          Poništi
        </Dugme>
      </div>

      {greska && <p className="error">{greska}</p>}

      <p className="count">Pronađeno nekretnina: {filtrirane.length}</p>

      <div className="grid">
        {filtrirane.map((n) => (
          <KarticaNekretnine key={n.id} nekretnina={n}>
            <Dugme naKlik={() => navigate('/nekretnine/' + n.id)}>Detaljnije</Dugme>
          </KarticaNekretnine>
        ))}
      </div>
    </div>
  );
}

export default Nekretnine;
