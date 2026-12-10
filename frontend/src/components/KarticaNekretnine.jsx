import { statusiNekretnine, formatirajCenu } from '../pomocne';

function KarticaNekretnine({ nekretnina, children }) {
  return (
    <div className="card">
      <img src={nekretnina.slikaUrl || '/nema-slike.svg'} alt={nekretnina.naziv} />
      <div className="card-body">
        <span className={'badge badge-' + nekretnina.status}>
          {statusiNekretnine[nekretnina.status]}
        </span>
        <h3>{nekretnina.naziv}</h3>
        <p className="card-info">
          {nekretnina.tip.naziv} &middot; {nekretnina.grad} &middot; {nekretnina.povrsina} m²
        </p>
        <p className="card-price">{formatirajCenu(nekretnina.cena)}</p>
        <div className="card-actions">{children}</div>
      </div>
    </div>
  );
}

export default KarticaNekretnine;
