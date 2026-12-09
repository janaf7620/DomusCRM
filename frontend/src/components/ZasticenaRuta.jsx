import { Navigate } from 'react-router-dom';

function ZasticenaRuta({ korisnik, uloge, children }) {
  if (!korisnik) {
    return <Navigate to="/prijava" />;
  }

  if (!uloge.includes(korisnik.uloga)) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ZasticenaRuta;
