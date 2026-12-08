module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Razgledanja', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      datum: { type: Sequelize.DATEONLY, allowNull: false },
      status: { type: Sequelize.STRING, allowNull: false, defaultValue: 'na_cekanju' },
      napomena: { type: Sequelize.STRING },
      nekretninaId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Nekretnine', key: 'id' },
        onDelete: 'CASCADE'
      },
      klijentId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Korisnici', key: 'id' }
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Razgledanja');
  }
};
