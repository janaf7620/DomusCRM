module.exports = (sequelize, DataTypes) => {
  const Razgledanje = sequelize.define(
    'Razgledanje',
    {
      datum: { type: DataTypes.DATEONLY, allowNull: false },
      status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'na_cekanju' },
      napomena: { type: DataTypes.STRING },
      nekretninaId: { type: DataTypes.INTEGER, allowNull: false },
      klijentId: { type: DataTypes.INTEGER, allowNull: false }
    },
    { tableName: 'Razgledanja' }
  );

  return Razgledanje;
};
