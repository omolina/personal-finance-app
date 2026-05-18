const request = require('supertest');
const app = require('../index');

describe('Auth', () => {
  it('registers and logs in', async () => {
    const email = `test+${Date.now()}@example.com`;
    const pw = 'password123';

    const res = await request(app).post('/api/auth/register').send({ name: 'Test', email, password: pw });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();

    const res2 = await request(app).post('/api/auth/login').send({ email, password: pw });
    expect(res2.status).toBe(200);
    expect(res2.body.token).toBeDefined();
  }, 20000);
});
