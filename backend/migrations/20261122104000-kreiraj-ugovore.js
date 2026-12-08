module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Ugovori', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      cena: { type: Sequelize.INTEGER, allowNull: false },
      datum: { type: Sequelize.DATEONLY, allowNull: false },
      nekretninaId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Nekretnine', key: 'id' }
      },
      klijentId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Korisnici', key: 'id' }
      },
      agentId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Korisnici', key: 'id' }
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Ugovori');
  }
};
