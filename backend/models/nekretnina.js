module.exports = (sequelize, DataTypes) => {
  const Nekretnina = sequelize.define(
    'Nekretnina',
    {
      naziv: { type: DataTypes.STRING, allowNull: false },
      opis: { type: DataTypes.TEXT },
      grad: { type: DataTypes.STRING, allowNull: false },
      adresa: { type: DataTypes.STRING },
      cena: { type: DataTypes.INTEGER, allowNull: false },
      povrsina: { type: DataTypes.INTEGER, allowNull: false },
      status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'dostupna' },
      slikaUrl: { type: DataTypes.STRING },
      tipId: { type: DataTypes.INTEGER, allowNull: false },
      agentId: { type: DataTypes.INTEGER, allowNull: false }
    },
    { tableName: 'Nekretnine' }
  );

  return Nekretnina;
};
