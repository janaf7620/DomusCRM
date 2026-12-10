import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import { statusiNekretnine, formatirajCenu } from '../pomocne';

function DetaljiNekretnine() {
  const { id } = useParams();
  const [nekretnina, setNekretnina] = useState(null);
  const [greska, setGreska] = useState('');

  useEffect(() => {
    ucitajNekretninu();
  }, [id]);

  async function ucitajNekretninu() {
    try {
      const odgovor = await api.get('/nekretnine/' + id);
      setNekretnina(odgovor.data);
    } catch (greskaZahteva) {
      setGreska(porukaGreske(greskaZahteva));
    }
  }

  if (!nekretnina) {
    return <p className="error">{greska || 'Učitavanje...'}</p>;
  }

  return (
    <div>
      <Link to="/">&larr; Nazad na ponudu</Link>

      <div className="details">
        <img src={nekretnina.slikaUrl || '/nema-slike.svg'} alt={nekretnina.naziv} />

        <div className="details-info">
          <span className={'badge badge-' + nekretnina.status}>
            {statusiNekretnine[nekretnina.status]}
          </span>
          <h1>{nekretnina.naziv}</h1>
          <p className="card-price">{formatirajCenu(nekretnina.cena)}</p>

          <table className="details-table">
            <tbody>
              <tr>
                <td>Tip</td>
                <td>{nekretnina.tip.naziv}</td>
              </tr>
              <tr>
                <td>Grad</td>
                <td>{nekretnina.grad}</td>
              </tr>
              <tr>
                <td>Adresa</td>
                <td>{nekretnina.adresa}</td>
              </tr>
              <tr>
                <td>Površina</td>
                <td>{nekretnina.povrsina} m²</td>
              </tr>
            </tbody>
          </table>

          <p>{nekretnina.opis}</p>

          <div className="agent-box">
            <strong>Agent: {nekretnina.agent.ime}</strong>
            <span>{nekretnina.agent.email}</span>
            <span>{nekretnina.agent.telefon}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetaljiNekretnine;
