module.exports = (sequelize, DataTypes) => {
  const TipNekretnine = sequelize.define(
    'TipNekretnine',
    {
      naziv: { type: DataTypes.STRING, allowNull: false }
    },
    { tableName: 'TipoviNekretnina' }
  );

  return TipNekretnine;
};
