import { Link } from 'react-router-dom';

function Navigacija() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        DomusCRM
      </Link>
      <div className="nav-links">
        <Link to="/">Nekretnine</Link>
      </div>
    </nav>
  );
}

export default Navigacija;
