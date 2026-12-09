const jwt = require('jsonwebtoken');

const TAJNI_KLJUC = process.env.JWT_SECRET || 'domus_tajna';

function proveriToken(req, res, next) {
  const zaglavlje = req.headers.authorization;

  if (!zaglavlje) {
    return res.status(401).json({ poruka: 'Niste prijavljeni' });
  }

  const token = zaglavlje.split(' ')[1];

  try {
    req.korisnik = jwt.verify(token, TAJNI_KLJUC);
    next();
  } catch (greska) {
    res.status(401).json({ poruka: 'Token nije ispravan' });
  }
}

function jeAdmin(req, res, next) {
  if (req.korisnik.uloga !== 'admin') {
    return res.status(403).json({ poruka: 'Nemate dozvolu za ovu akciju' });
  }
  next();
}

function jeAgent(req, res, next) {
  if (req.korisnik.uloga !== 'agent') {
    return res.status(403).json({ poruka: 'Nemate dozvolu za ovu akciju' });
  }
  next();
}

function jeKlijent(req, res, next) {
  if (req.korisnik.uloga !== 'klijent') {
    return res.status(403).json({ poruka: 'Nemate dozvolu za ovu akciju' });
  }
  next();
}

module.exports = { proveriToken, jeAdmin, jeAgent, jeKlijent, TAJNI_KLJUC };
