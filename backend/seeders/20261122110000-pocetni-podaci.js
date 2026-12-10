const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface) {
    const sada = new Date();

    await queryInterface.bulkInsert('Korisnici', [
      {
        ime: 'Ana Admin',
        email: 'admin@domus.rs',
        lozinka: bcrypt.hashSync('admin123', 10),
        uloga: 'admin',
        telefon: '0601111111',
        createdAt: sada,
        updatedAt: sada
      },
      {
        ime: 'Marko Marković',
        email: 'marko@domus.rs',
        lozinka: bcrypt.hashSync('agent123', 10),
        uloga: 'agent',
        telefon: '0612222222',
        createdAt: sada,
        updatedAt: sada
      },
      {
        ime: 'Jelena Jovanović',
        email: 'jelena@domus.rs',
        lozinka: bcrypt.hashSync('agent123', 10),
        uloga: 'agent',
        telefon: '0623333333',
        createdAt: sada,
        updatedAt: sada
      },
      {
        ime: 'Petar Petrović',
        email: 'petar@gmail.com',
        lozinka: bcrypt.hashSync('klijent123', 10),
        uloga: 'klijent',
        telefon: '0634444444',
        createdAt: sada,
        updatedAt: sada
      }
    ]);

    await queryInterface.bulkInsert('TipoviNekretnina', [
      { naziv: 'Stan', createdAt: sada, updatedAt: sada },
      { naziv: 'Kuća', createdAt: sada, updatedAt: sada },
      { naziv: 'Poslovni prostor', createdAt: sada, updatedAt: sada },
      { naziv: 'Plac', createdAt: sada, updatedAt: sada }
    ]);

    await queryInterface.bulkInsert('Nekretnine', [
      {
        naziv: 'Dvosoban stan na Vračaru',
        opis: 'Svetao dvosoban stan na trećem spratu, u blizini Hrama Svetog Save. Zgrada ima lift, grejanje je centralno.',
        grad: 'Beograd',
        adresa: 'Njegoševa 12',
        cena: 145000,
        povrsina: 58,
        status: 'dostupna',
        slikaUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600',
        tipId: 1,
        agentId: 2,
        createdAt: sada,
        updatedAt: sada
      },
      {
        naziv: 'Garsonjera u centru Novog Sada',
        opis: 'Kompletno renovirana garsonjera, idealna za studente ili izdavanje. Useljiva odmah.',
        grad: 'Novi Sad',
        adresa: 'Zmaj Jovina 5',
        cena: 72000,
        povrsina: 28,
        status: 'dostupna',
        slikaUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600',
        tipId: 1,
        agentId: 3,
        createdAt: sada,
        updatedAt: sada
      },
      {
        naziv: 'Porodična kuća sa dvorištem',
        opis: 'Kuća na dva nivoa sa velikim dvorištem i garažom. Mirna ulica, škola i vrtić su u blizini.',
        grad: 'Niš',
        adresa: 'Bulevar Nemanjića 48',
        cena: 120000,
        povrsina: 160,
        status: 'dostupna',
        slikaUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600',
        tipId: 2,
        agentId: 2,
        createdAt: sada,
        updatedAt: sada
      },
      {
        naziv: 'Moderna vila sa bazenom',
        opis: 'Luksuzna vila na Dedinju sa bazenom, pet spavaćih soba i garažom za dva automobila.',
        grad: 'Beograd',
        adresa: 'Užička 30',
        cena: 480000,
        povrsina: 320,
        status: 'dostupna',
        slikaUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600',
        tipId: 2,
        agentId: 3,
        createdAt: sada,
        updatedAt: sada
      },
      {
        naziv: 'Poslovni prostor na Novom Beogradu',
        opis: 'Kancelarijski prostor u poslovnoj zgradi, otvorenog tipa, sa kuhinjom i dva parking mesta.',
        grad: 'Beograd',
        adresa: 'Bulevar Mihajla Pupina 10',
        cena: 210000,
        povrsina: 110,
        status: 'dostupna',
        slikaUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600',
        tipId: 3,
        agentId: 2,
        createdAt: sada,
        updatedAt: sada
      },
      {
        naziv: 'Plac na Fruškoj gori',
        opis: 'Građevinski plac sa pogledom, struja i voda su na placu. Asfaltni put do parcele.',
        grad: 'Sremski Karlovci',
        adresa: 'Karlovački vinogradi bb',
        cena: 35000,
        povrsina: 800,
        status: 'dostupna',
        slikaUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600',
        tipId: 4,
        agentId: 3,
        createdAt: sada,
        updatedAt: sada
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Nekretnine', null, {});
    await queryInterface.bulkDelete('TipoviNekretnina', null, {});
    await queryInterface.bulkDelete('Korisnici', null, {});
  }
};
