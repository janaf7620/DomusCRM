const { TipNekretnine, Nekretnina } = require('../models');

async function vratiSve(req, res) {
  try {
    const tipovi = await TipNekretnine.findAll({ order: [['naziv', 'ASC']] });
    res.json(tipovi);
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

async function dodaj(req, res) {
  try {
    const { naziv } = req.body;

    if (!naziv) {
      return res.status(400).json({ poruka: 'Naziv tipa je obavezan' });
    }

    const tip = await TipNekretnine.create({ naziv });

    res.status(201).json(tip);
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

async function obrisi(req, res) {
  try {
    const tip = await TipNekretnine.findByPk(req.params.id);

    if (!tip) {
      return res.status(404).json({ poruka: 'Tip nije pronađen' });
    }

    const brojNekretnina = await Nekretnina.count({ where: { tipId: tip.id } });
    if (brojNekretnina > 0) {
      return res.status(400).json({ poruka: 'Tip se koristi i ne može da se obriše' });
    }

    await tip.destroy();

    res.json({ poruka: 'Tip je obrisan' });
  } catch (greska) {
    res.status(500).json({ poruka: 'Greška na serveru' });
  }
}

module.exports = { vratiSve, dodaj, obrisi };
