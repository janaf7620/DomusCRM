module.exports = (sequelize, DataTypes) => {
  const Ugovor = sequelize.define(
    'Ugovor',
    {
      cena: { type: DataTypes.INTEGER, allowNull: false },
      datum: { type: DataTypes.DATEONLY, allowNull: false },
      nekretninaId: { type: DataTypes.INTEGER, allowNull: false },
      klijentId: { type: DataTypes.INTEGER, allowNull: false },
      agentId: { type: DataTypes.INTEGER, allowNull: false }
    },
    { tableName: 'Ugovori' }
  );

  return Ugovor;
};
