module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('Nekretnine', 'opis', {
      type: Sequelize.TEXT
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('Nekretnine', 'opis', {
      type: Sequelize.STRING
    });
  }
};
