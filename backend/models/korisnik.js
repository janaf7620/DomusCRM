module.exports = (sequelize, DataTypes) => {
  const Korisnik = sequelize.define(
    'Korisnik',
    {
      ime: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
      lozinka: { type: DataTypes.STRING, allowNull: false },
      uloga: { type: DataTypes.STRING, allowNull: false, defaultValue: 'klijent' },
      telefon: { type: DataTypes.STRING }
    },
    { tableName: 'Korisnici' }
  );

  return Korisnik;
};
