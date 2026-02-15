const { faker } = require('@faker-js/faker');

function generateUser() {
  return {
    username: faker.internet.userName(),
    password: faker.internet.password({ length: 10 }),
    email: faker.internet.email()
  };
}

module.exports = { generateUser };