const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Korisnik } = require('../models');
const { TAJNI_KLJUC } = require('../middleware/auth');

async function registracija(req, res) {
  try {
    const { ime, email, lozinka, telefon } = req.body;

    if (!ime || !email || !lozinka) {
      return res.status(400).json({ poruka: 'Ime, email i lozinka su obavezni' });
    }

    const formatEmaila = /^\S+@\S+\.\S+$/;
    if (!formatEmaila.test(email)) {
      return res.status(400).json({ poruka: 'Email nije ispravan' });
    }

    if (lozinka.length < 6) {
      return res.status(400).json({ poruka: 'Lozinka mora imati najmanje 6 karaktera' });
    }

    const postojeci = await Korisnik.findOne({ where: { email } });
    if (postojeci) {
      return res.status(400).json({ poruka: 'Korisnik sa ovim emailom već postoji' });
    }

    const hesiranaLozinka = await bcrypt.hash(lozinka, 10);
    const korisnik = await Korisnik.create({
      ime,
      email,
      lozinka: hesiranaLozinka,
      telefon,
      uloga: 'klijent'
    });

    res.status(201).json({
      poruka: 'Uspešna registracija',
      korisnik: {
        id: korisnik.id,
        ime: korisnik.ime,
        email: korisnik.email,
        uloga: korisnik.uloga
      }
    });
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

async function prijava(req, res) {
  try {
    const { email, lozinka } = req.body;

    if (!email || !lozinka) {
      return res.status(400).json({ poruka: 'Email i lozinka su obavezni' });
    }

    const korisnik = await Korisnik.findOne({ where: { email } });
    if (!korisnik) {
      return res.status(401).json({ poruka: 'Pogrešan email ili lozinka' });
    }

    const ispravna = await bcrypt.compare(lozinka, korisnik.lozinka);
    if (!ispravna) {
      return res.status(401).json({ poruka: 'Pogrešan email ili lozinka' });
    }

    const podaciTokena = { id: korisnik.id, uloga: korisnik.uloga };
    const token = jwt.sign(podaciTokena, TAJNI_KLJUC, { expiresIn: '1d' });

    res.json({
      token,
      korisnik: {
        id: korisnik.id,
        ime: korisnik.ime,
        email: korisnik.email,
        uloga: korisnik.uloga
      }
    });
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

function odjava(req, res) {
  res.json({ poruka: 'Uspešna odjava' });
}

module.exports = { registracija, prijava, odjava };
