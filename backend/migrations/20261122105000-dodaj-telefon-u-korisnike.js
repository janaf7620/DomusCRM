module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Korisnici', 'telefon', {
      type: Sequelize.STRING
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('Korisnici', 'telefon');
  }
};
