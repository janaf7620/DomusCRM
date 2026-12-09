function PoljeZaUnos({ labela, tip = 'text', vrednost, naPromenu, pomocniTekst, greska }) {
  return (
    <div className="input-field">
      <label>{labela}</label>
      <input type={tip} value={vrednost} onChange={naPromenu} placeholder={pomocniTekst} />
      {greska && <span className="input-error">{greska}</span>}
    </div>
  );
}

export default PoljeZaUnos;
