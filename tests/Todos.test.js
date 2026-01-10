const request = require('supertest');
const app = require('../app');

let token;

test('Login valid user', async () => {
  const res = await request(app).post('/users/login').send({
    email: 'test@test.com',
    password: '1234'
  });
  token = res.body.data.result;
  expect(token).toBeDefined();
});

test('Get todos with token', async () => {
  const res = await request(app)
    .get('/todos')
    .set('Authorization', `Bearer ${token}`);
  expect(res.statusCode).toBe(200);
});
