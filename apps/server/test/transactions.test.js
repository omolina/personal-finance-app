const request = require('supertest');
const app = require('../index');

describe('Transactions', () => {
  it('creates and lists transactions', async () => {
    const email = `tx+${Date.now()}@example.com`;
    const pw = 'password123';
    const reg = await request(app).post('/api/auth/register').send({ name: 'T', email, password: pw });
    const token = reg.body.token;

    const tx = await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${token}`)
      .send({ date: new Date().toISOString(), description: 'Test tx', amount: 10, currency: 'CLP', type: 'expense' });

    expect(tx.status).toBe(200);
    expect(tx.body.id).toBeDefined();

    const list = await request(app).get('/api/transactions').set('Authorization', `Bearer ${token}`);
    expect(list.status).toBe(200);
    expect(Array.isArray(list.body)).toBe(true);
  }, 20000);
});
