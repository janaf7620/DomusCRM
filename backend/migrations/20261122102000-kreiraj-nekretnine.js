module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Nekretnine', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      naziv: { type: Sequelize.STRING, allowNull: false },
      opis: { type: Sequelize.STRING },
      grad: { type: Sequelize.STRING, allowNull: false },
      adresa: { type: Sequelize.STRING },
      cena: { type: Sequelize.INTEGER, allowNull: false },
      povrsina: { type: Sequelize.INTEGER, allowNull: false },
      status: { type: Sequelize.STRING, allowNull: false, defaultValue: 'dostupna' },
      slikaUrl: { type: Sequelize.STRING },
      tipId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'TipoviNekretnina', key: 'id' }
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
    await queryInterface.dropTable('Nekretnine');
  }
};
