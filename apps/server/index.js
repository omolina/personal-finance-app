const express = require('express');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const xlsx = require('xlsx');
const cors = require('cors');
const prisma = require('../packages/database');

const app = express();
const port = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

app.use(cors());
app.use(express.json());

function generateToken(user) {
  return jwt.sign({ sub: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
}

async function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).send({ error: 'Missing authorization' });
  const parts = auth.split(' ');
  if (parts.length !== 2) return res.status(401).send({ error: 'Invalid authorization' });
  const token = parts[1];
  try {
    const data = jwt.verify(token, JWT_SECRET);
    const user = await prisma.user.findUnique({ where: { id: data.sub } });
    if (!user) return res.status(401).send({ error: 'User not found' });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).send({ error: 'Invalid token' });
  }
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password) return res.status(400).send({ error: 'email and password required' });
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return res.status(400).send({ error: 'Email already registered' });
  const hash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { name, email, passwordHash: hash } });
  const token = generateToken(user);
  res.json({ user: { id: user.id, email: user.email, name: user.name }, token });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).send({ error: 'email and password required' });
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).send({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(400).send({ error: 'Invalid credentials' });
  const token = generateToken(user);
  res.json({ user: { id: user.id, email: user.email, name: user.name }, token });
});

app.get('/api/transactions', authMiddleware, async (req, res) => {
  const txs = await prisma.transaction.findMany({ where: { account: { userId: req.user.id } }, orderBy: { date: 'desc' } });
  res.json(txs);
});

// Simple transaction create
app.post('/api/transactions', authMiddleware, async (req, res) => {
  const { accountId, date, description, amount, currency, type, categoryId } = req.body;
  const tx = await prisma.transaction.create({ data: { accountId, date: new Date(date), description, amount: Number(amount), currency: currency || 'CLP', type, categoryId } });
  res.json(tx);
});

// Import endpoint (accepts CSV or XLSX)
const upload = multer({ dest: '/tmp' });
app.post('/api/transactions/import', authMiddleware, upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).send({ error: 'file required' });
  const batch = await prisma.importBatch.create({ data: { userId: req.user.id, fileName: req.file.originalname, fileType: req.file.mimetype } });
  try {
    const workbook = xlsx.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = xlsx.utils.sheet_to_json(sheet);
    const created = [];
    for (const r of rows) {
      // Expect columns: date, description, amount, currency (optional), type
      const tx = await prisma.transaction.create({ data: {
        importBatchId: batch.id,
        accountId: null,
        date: r.date ? new Date(r.date) : new Date(),
        description: r.description ? String(r.description) : String(r.Description || ''),
        amount: Number(r.amount || r.Amount || 0),
        currency: r.currency ? String(r.currency) : 'CLP',
        type: r.type && (r.type === 'income' || r.type === 'expense') ? r.type : 'expense'
      }});
      created.push(tx);
    }
    await prisma.importBatch.update({ where: { id: batch.id }, data: { status: 'processed', importedAt: new Date() } });
    res.json({ imported: created.length, batchId: batch.id });
  } catch (err) {
    await prisma.importBatch.update({ where: { id: batch.id }, data: { status: 'failed' } });
    res.status(500).send({ error: 'Import failed', details: err.message });
  }
});

app.get('/api/budgets', authMiddleware, async (req, res) => {
  const budgets = await prisma.budget.findMany({ where: { userId: req.user.id } });
  res.json(budgets);
});

app.post('/api/budgets', authMiddleware, async (req, res) => {
  const { categoryId, periodStart, periodEnd, limit } = req.body;
  const b = await prisma.budget.create({ data: { userId: req.user.id, categoryId, periodStart: new Date(periodStart), periodEnd: new Date(periodEnd), limit: Number(limit) } });
  res.json(b);
});

// Serve static frontend
app.use(express.static(path.join(__dirname, '..', 'web')));
app.get('*', (req, res) => {
  const index = path.join(__dirname, '..', 'web', 'index.html');
  if (require('fs').existsSync(index)) return res.sendFile(index);
  res.status(404).send('Not Found');
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
