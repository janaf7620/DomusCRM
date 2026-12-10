const { Razgledanje, Nekretnina, Korisnik } = require('../models');

async function vratiSve(req, res) {
  try {
    const uslov = {};
    const uslovNekretnine = {};

    if (req.korisnik.uloga === 'klijent') {
      uslov.klijentId = req.korisnik.id;
    }

    if (req.korisnik.uloga === 'agent') {
      uslovNekretnine.agentId = req.korisnik.id;
    }

    const razgledanja = await Razgledanje.findAll({
      where: uslov,
      include: [
        { model: Nekretnina, as: 'nekretnina', where: uslovNekretnine },
        { model: Korisnik, as: 'klijent', attributes: ['id', 'ime', 'email', 'telefon'] }
      ],
      order: [['datum', 'DESC']]
    });

    res.json(razgledanja);
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

async function zakazi(req, res) {
  try {
    const { nekretninaId, datum, napomena } = req.body;

    if (!nekretninaId || !datum) {
      return res.status(400).json({ poruka: 'Nekretnina i datum su obavezni' });
    }

    const nekretnina = await Nekretnina.findByPk(nekretninaId);
    if (!nekretnina) {
      return res.status(404).json({ poruka: 'Nekretnina nije pronađena' });
    }

    if (nekretnina.status === 'prodata') {
      return res.status(400).json({ poruka: 'Nekretnina je već prodata' });
    }

    const razgledanje = await Razgledanje.create({
      nekretninaId,
      datum,
      napomena,
      klijentId: req.korisnik.id
    });

    res.status(201).json(razgledanje);
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

async function promeniStatus(req, res) {
  try {
    const { status } = req.body;

    if (status !== 'potvrdjeno' && status !== 'odbijeno') {
      return res.status(400).json({ poruka: 'Status mora biti potvrdjeno ili odbijeno' });
    }

    const razgledanje = await Razgledanje.findByPk(req.params.id, {
      include: [{ model: Nekretnina, as: 'nekretnina' }]
    });

    if (!razgledanje) {
      return res.status(404).json({ poruka: 'Razgledanje nije pronađeno' });
    }

    if (razgledanje.nekretnina.agentId !== req.korisnik.id) {
      return res.status(403).json({ poruka: 'Ovo razgledanje nije za vašu nekretninu' });
    }

    await razgledanje.update({ status });

    res.json(razgledanje);
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

module.exports = { vratiSve, zakazi, promeniStatus };
