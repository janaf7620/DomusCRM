const { Ugovor, Razgledanje, Nekretnina, Korisnik } = require('../models');

async function vratiSve(req, res) {
  try {
    const uslov = {};

    if (req.korisnik.uloga === 'klijent') {
      uslov.klijentId = req.korisnik.id;
    }

    if (req.korisnik.uloga === 'agent') {
      uslov.agentId = req.korisnik.id;
    }

    const ugovori = await Ugovor.findAll({
      where: uslov,
      include: [
        { model: Nekretnina, as: 'nekretnina', attributes: ['id', 'naziv', 'grad'] },
        { model: Korisnik, as: 'klijent', attributes: ['id', 'ime', 'email'] },
        { model: Korisnik, as: 'agent', attributes: ['id', 'ime', 'email'] }
      ],
      order: [['id', 'DESC']]
    });

    res.json(ugovori);
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

async function kreiraj(req, res) {
  try {
    const { razgledanjeId, cena } = req.body;

    if (!razgledanjeId || !cena) {
      return res.status(400).json({ poruka: 'Razgledanje i cena su obavezni' });
    }

    const razgledanje = await Razgledanje.findByPk(razgledanjeId, {
      include: [{ model: Nekretnina, as: 'nekretnina' }]
    });

    if (!razgledanje) {
      return res.status(404).json({ poruka: 'Razgledanje nije pronađeno' });
    }

    const nekretnina = razgledanje.nekretnina;

    if (nekretnina.agentId !== req.korisnik.id) {
      return res.status(403).json({ poruka: 'Ovo razgledanje nije za vašu nekretninu' });
    }

    if (razgledanje.status !== 'potvrdjeno') {
      return res.status(400).json({ poruka: 'Razgledanje mora biti potvrđeno' });
    }

    if (nekretnina.status === 'prodata') {
      return res.status(400).json({ poruka: 'Nekretnina je već prodata' });
    }

    const ugovor = await Ugovor.create({
      cena,
      datum: new Date(),
      nekretninaId: nekretnina.id,
      klijentId: razgledanje.klijentId,
      agentId: req.korisnik.id
    });

    await nekretnina.update({ status: 'prodata' });

    res.status(201).json(ugovor);
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

module.exports = { vratiSve, kreiraj };
