const { Nekretnina, TipNekretnine, Korisnik } = require('../models');

const veze = [
  { model: TipNekretnine, as: 'tip', attributes: ['id', 'naziv'] },
  { model: Korisnik, as: 'agent', attributes: ['id', 'ime', 'email', 'telefon'] }
];

async function vratiSve(req, res) {
  try {
    const nekretnine = await Nekretnina.findAll({ include: veze, order: [['id', 'DESC']] });
    res.json(nekretnine);
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

async function vratiJednu(req, res) {
  try {
    const nekretnina = await Nekretnina.findByPk(req.params.id, { include: veze });

    if (!nekretnina) {
      return res.status(404).json({ poruka: 'Nekretnina nije pronađena' });
    }

    res.json(nekretnina);
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

async function dodaj(req, res) {
  try {
    const { naziv, opis, grad, adresa, cena, povrsina, slikaUrl, tipId } = req.body;

    if (!naziv || !grad || !cena || !povrsina || !tipId) {
      return res.status(400).json({ poruka: 'Naziv, grad, cena, površina i tip su obavezni' });
    }

    const nekretnina = await Nekretnina.create({
      naziv,
      opis,
      grad,
      adresa,
      cena,
      povrsina,
      slikaUrl,
      tipId,
      agentId: req.korisnik.id
    });

    res.status(201).json(nekretnina);
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

async function izmeni(req, res) {
  try {
    const nekretnina = await Nekretnina.findByPk(req.params.id);

    if (!nekretnina) {
      return res.status(404).json({ poruka: 'Nekretnina nije pronađena' });
    }

    if (nekretnina.agentId !== req.korisnik.id) {
      return res.status(403).json({ poruka: 'Možete menjati samo svoje nekretnine' });
    }

    const { naziv, opis, grad, adresa, cena, povrsina, slikaUrl, tipId } = req.body;

    if (!naziv || !grad || !cena || !povrsina || !tipId) {
      return res.status(400).json({ poruka: 'Naziv, grad, cena, površina i tip su obavezni' });
    }

    await nekretnina.update({ naziv, opis, grad, adresa, cena, povrsina, slikaUrl, tipId });

    res.json(nekretnina);
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

async function obrisi(req, res) {
  try {
    const nekretnina = await Nekretnina.findByPk(req.params.id);

    if (!nekretnina) {
      return res.status(404).json({ poruka: 'Nekretnina nije pronađena' });
    }

    if (nekretnina.agentId !== req.korisnik.id) {
      return res.status(403).json({ poruka: 'Možete brisati samo svoje nekretnine' });
    }

    if (nekretnina.status === 'prodata') {
      return res.status(400).json({ poruka: 'Prodata nekretnina ne može da se obriše' });
    }

    await nekretnina.destroy();

    res.json({ poruka: 'Nekretnina je obrisana' });
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

module.exports = { vratiSve, vratiJednu, dodaj, izmeni, obrisi };
