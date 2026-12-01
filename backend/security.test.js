const { test } = require('node:test');
const assert = require('node:assert/strict');
const { randomBytes } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

test('missing signing configuration stops startup', () => {
  const result = spawnSync(process.execPath, ['-e', "delete process.env.JWT_SECRET; require('./token')"], { cwd: __dirname, encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Configure JWT_SECRET/);
});

test('local API authentication, CORS and manual order intake', async (t) => {
  process.env.JWT_SECRET = randomBytes(40).toString('hex');
  process.env.NODE_ENV = 'production';
  process.env.CORS_ORIGIN = 'https://unapproved.vercel.app';
  const users = new Map();
  let mailWorks = true;
  let sent = 0;
  let saveWorks = true;
  class MockUser {
    constructor(fields) { Object.assign(this, { id: 'test-user', orders: [], savedProducts: [] }, fields); }
    static async findOne({ email }) { return users.get(email); }
    static async findById(id) { return [...users.values()].find((user) => user.id === id); }
    async save() {
      if (!saveWorks) throw new Error('mock persistence failure');
      users.set(this.email, this);
    }
  }
  function stub(path, exports) {
    const id = require.resolve(path);
    require.cache[id] = { id, filename: id, loaded: true, exports };
  }
  stub('./db', { initDb: async () => {} });
  stub('./models/User', MockUser);
  stub('./services/emailService', {
    sendWelcomeEmail: async () => {},
    sendOrderEmails: async () => {
      sent++;
      return { customer: { ok: mailWorks }, admin: { ok: mailWorks } };
    },
  });
  const app = require('./server');
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  const base = `http://127.0.0.1:${server.address().port}`;
  const request = (path, body, token) => fetch(base + path, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', ...(token ? { 'x-auth-token': token } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const preflight = (origin) => fetch(base + '/api/order', {
    method: 'OPTIONS',
    headers: { Origin: origin, 'Access-Control-Request-Method': 'POST' },
  });
  const registration = { firstName: 'Test', lastName: 'User', email: 'test@example.invalid', password: 'fake-account-password' };
  const order = {
    formData: { ...registration, password: undefined, phone: '5550100', address: 'Test Street', city: 'Test City', state: 'CA', zip: '90001' },
    items: [{ name: 'Mock item', quantity: 2, price: 6 }],
    total: 12.96,
    paymentMethod: 'bank-transfer',
  };
  await t.test('production CORS, preflight and Helmet', async () => {
    for (const origin of ['https://pureprotocols.com', 'https://www.pureprotocols.com']) {
      const response = await preflight(origin);
      assert.equal(response.status, 204);
      assert.equal(response.headers.get('access-control-allow-origin'), origin);
      assert.equal(response.headers.get('access-control-allow-credentials'), null);
    }
    for (const origin of ['http://localhost:5173', 'https://unapproved.vercel.app', 'https://unapproved.onrender.com', 'null']) {
      assert.equal((await preflight(origin)).status, 403);
    }
    const response = await request('/');
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(response.headers.get('x-powered-by'), null);
  });
  let token;
  await t.test('register, login and account data', async () => {
    assert.equal((await request('/api/auth/register', { ...registration, password: 'x' })).status, 400);
    assert.equal((await request('/api/auth/login', { email: 'bad', password: 'x' })).status, 400);
    const registered = await request('/api/auth/register', registration);
    assert.equal(registered.status, 200);
    assert.ok(await bcrypt.compare(registration.password, users.get(registration.email).password));
    assert.equal((await request('/api/auth/login', { ...registration, password: 'wrong' })).status, 400);
    const login = await request('/api/auth/login', registration);
    assert.equal(login.status, 200);
    ({ token } = await login.json());
    const payload = jwt.decode(token);
    assert.equal(payload.exp - payload.iat, 8 * 60 * 60);
    const me = await request('/api/auth/me', undefined, token);
    assert.equal(me.status, 200);
    assert.equal(me.headers.get('cache-control'), 'no-store');
    const profile = await me.json();
    assert.equal(profile.email, registration.email);
    assert.equal(Object.hasOwn(profile, 'password'), false);
  });
  await t.test('missing, malformed and expired credentials', async () => {
    const expired = jwt.sign({ user: { id: 'test-user' } }, process.env.JWT_SECRET, {
      algorithm: 'HS256', expiresIn: -1, issuer: 'pureprotocol-api', audience: 'pureprotocol-store',
    });
    for (const invalid of [undefined, 'invalid', expired]) {
      assert.equal((await request('/api/auth/me', undefined, invalid)).status, 401);
    }
    assert.equal((await request('/api/order', order, expired)).status, 401);
    assert.equal(sent, 0);
  });
  await t.test('order validation, notification failure and pending status', async () => {
    assert.equal((await request('/api/order', { ...order, total: 1 })).status, 400);
    assert.equal(sent, 0);
    mailWorks = false;
    assert.equal((await request('/api/order', order)).status, 503);
    saveWorks = false;
    assert.equal((await request('/api/order', order, token)).status, 503);
    saveWorks = true;
    const response = await request('/api/order', order, token);
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.equal(result.status, 'pending_payment');
    assert.equal(result.instructionsSent, false);
    assert.match(result.orderId, /^PROTO-/);
    mailWorks = true;
    assert.equal((await request('/api/order', order)).status, 200);
  });
  await t.test('auth rate limiting', async () => {
    let status;
    for (let i = 0; i < 21 && status !== 429; i++) {
      status = (await request('/api/auth/login', { email: 'bad', password: 'x' })).status;
    }
    assert.equal(status, 429);
  });
});
