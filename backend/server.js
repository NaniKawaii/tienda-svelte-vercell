const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('./db');
const { requireAuth, JWT_SECRET } = require('./auth');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// health
app.get('/api/health', (_, res) => res.json({ ok: true }));

/**
 * AUTH VENDEDOR
 * POST /api/auth/register { username, password }
 * POST /api/auth/login { username, password }
 */
app.post('/api/auth/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || typeof username !== 'string') return res.status(400).json({ error: 'username requerido' });
  if (!password || typeof password !== 'string' || password.length < 6)
    return res.status(400).json({ error: 'password mínimo 6 caracteres' });

  try {
    const hash = await bcrypt.hash(password, 10);
    db.run(
      `INSERT INTO vendors (username, password_hash) VALUES (?, ?)`,
      [username.trim(), hash],
      function (err) {
        if (err) {
          if (String(err).includes('UNIQUE')) return res.status(409).json({ error: 'username ya existe' });
          return res.status(500).json({ error: 'DB error' });
        }
        res.status(201).json({ id: this.lastID });
      }
    );
  } catch {
    res.status(500).json({ error: 'Error al registrar' });
  }
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Credenciales incompletas' });

  db.get(
    `SELECT id, username, password_hash FROM vendors WHERE username = ?`,
    [username.trim()],
    async (err, row) => {
      if (err) return res.status(500).json({ error: 'DB error' });
      if (!row) return res.status(401).json({ error: 'Usuario o contraseña inválidos' });

      const ok = await bcrypt.compare(password, row.password_hash);
      if (!ok) return res.status(401).json({ error: 'Usuario o contraseña inválidos' });

      const token = jwt.sign({ vendor_id: row.id, username: row.username }, JWT_SECRET, { expiresIn: '7d' });
      res.json({ token, vendor: { id: row.id, username: row.username } });
    }
  );
});

/**
 * CLIENTE: listar items disponibles (público)
 */
app.get('/api/items', (req, res) => {
  db.all(
    `SELECT id, name, price, stock, created_at FROM items ORDER BY id DESC`,
    [],
    (err, rows) => {
      if (err) return res.status(500).json({ error: 'DB error' });
      res.json(rows);
    }
  );
});

/**
 * VENDEDOR: crear item (protegido)
 */
app.post('/api/items', requireAuth, (req, res) => {
  const { name, price, stock } = req.body;

  if (!name || typeof name !== 'string') return res.status(400).json({ error: 'name requerido' });
  const p = Number(price);
  const s = Number(stock);

  if (!Number.isFinite(p) || p < 0) return res.status(400).json({ error: 'price inválido' });
  if (!Number.isInteger(s) || s < 0) return res.status(400).json({ error: 'stock inválido' });

  db.run(
    `INSERT INTO items (vendor_id, name, price, stock) VALUES (?, ?, ?, ?)`,
    [req.user.vendor_id, name.trim(), p, s],
    function (err) {
      if (err) return res.status(500).json({ error: 'DB error' });
      res.status(201).json({ id: this.lastID });
    }
  );
});

/**
 * CLIENTE: crear pedido (público)
 */
app.post('/api/orders', (req, res) => {
  const { item_id, quantity, customer_name, customer_address, customer_phone } = req.body;

  const itemId = Number(item_id);
  const qty = Number(quantity);

  if (!Number.isInteger(itemId)) return res.status(400).json({ error: 'item_id inválido' });
  if (!Number.isInteger(qty) || qty <= 0) return res.status(400).json({ error: 'quantity inválida' });

  if (!customer_name || !customer_address || !customer_phone) {
    return res.status(400).json({ error: 'Datos del cliente incompletos' });
  }

  db.get(`SELECT stock FROM items WHERE id = ?`, [itemId], (err, item) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    if (!item) return res.status(404).json({ error: 'Item no existe' });
    if (item.stock < qty) return res.status(400).json({ error: 'Stock insuficiente' });

    db.serialize(() => {
      db.run('BEGIN TRANSACTION');

      db.run(
        `INSERT INTO orders (item_id, quantity, customer_name, customer_address, customer_phone)
         VALUES (?, ?, ?, ?, ?)`,
        [itemId, qty, customer_name.trim(), customer_address.trim(), customer_phone.trim()],
        function (err2) {
          if (err2) {
            db.run('ROLLBACK');
            return res.status(500).json({ error: 'DB error' });
          }

          db.run(`UPDATE items SET stock = stock - ? WHERE id = ?`, [qty, itemId], (err3) => {
            if (err3) {
              db.run('ROLLBACK');
              return res.status(500).json({ error: 'DB error' });
            }
            db.run('COMMIT');
            res.status(201).json({ ok: true });
          });
        }
      );
    });
  });
});

/**
 * VENDEDOR: ver pedidos de SUS items (protegido)
 */
app.get('/api/vendor/orders', requireAuth, (req, res) => {
  db.all(
    `
    SELECT
      o.id,
      o.created_at,
      o.quantity,
      o.customer_name,
      o.customer_address,
      o.customer_phone,
      i.id as item_id,
      i.name as item_name,
      i.price as item_price
    FROM orders o
    JOIN items i ON i.id = o.item_id
    WHERE i.vendor_id = ?
    ORDER BY o.id DESC
    `,
    [req.user.vendor_id],
    (err, rows) => {
      if (err) return res.status(500).json({ error: 'DB error' });
      res.json(rows);
    }
  );
});

/**
 * VENDEDOR: ver SUS items (protegido)
 */
app.get('/api/vendor/items', requireAuth, (req, res) => {
  db.all(
    `SELECT id, name, price, stock, created_at FROM items WHERE vendor_id = ? ORDER BY id DESC`,
    [req.user.vendor_id],
    (err, rows) => {
      if (err) return res.status(500).json({ error: 'DB error' });
      res.json(rows);
    }
  );
});

app.listen(PORT, () => {
  console.log(`Backend listo en http://localhost:${PORT}`);
});
