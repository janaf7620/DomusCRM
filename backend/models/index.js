const { Sequelize, DataTypes } = require('sequelize');
const config = require('../config/config').development;

const sequelize = new Sequelize(config.database, config.username, config.password, {
  host: config.host,
  dialect: config.dialect,
  logging: false
});

const Korisnik = require('./korisnik')(sequelize, DataTypes);
const TipNekretnine = require('./tipNekretnine')(sequelize, DataTypes);
const Nekretnina = require('./nekretnina')(sequelize, DataTypes);
const Razgledanje = require('./razgledanje')(sequelize, DataTypes);
const Ugovor = require('./ugovor')(sequelize, DataTypes);

TipNekretnine.hasMany(Nekretnina, { foreignKey: 'tipId' });
Nekretnina.belongsTo(TipNekretnine, { as: 'tip', foreignKey: 'tipId' });

Korisnik.hasMany(Nekretnina, { foreignKey: 'agentId' });
Nekretnina.belongsTo(Korisnik, { as: 'agent', foreignKey: 'agentId' });

Nekretnina.hasMany(Razgledanje, { foreignKey: 'nekretninaId' });
Razgledanje.belongsTo(Nekretnina, { as: 'nekretnina', foreignKey: 'nekretninaId' });

Korisnik.hasMany(Razgledanje, { foreignKey: 'klijentId' });
Razgledanje.belongsTo(Korisnik, { as: 'klijent', foreignKey: 'klijentId' });

Nekretnina.hasMany(Ugovor, { foreignKey: 'nekretninaId' });
Ugovor.belongsTo(Nekretnina, { as: 'nekretnina', foreignKey: 'nekretninaId' });

Ugovor.belongsTo(Korisnik, { as: 'klijent', foreignKey: 'klijentId' });
Ugovor.belongsTo(Korisnik, { as: 'agent', foreignKey: 'agentId' });

module.exports = { sequelize, Korisnik, TipNekretnine, Nekretnina, Razgledanje, Ugovor };
