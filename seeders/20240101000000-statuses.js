module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Statuses', [
      { status: 'Not Started' },
      { status: 'Started' },
      { status: 'Completed' },
      { status: 'Deleted' }
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Statuses', null, {});
  }
};
