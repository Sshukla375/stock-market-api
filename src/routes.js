const express = require('express');
const router = express.Router();
const db = require('./database');
const authenticate = require('./middleware');

// GET all stocks
router.get('/stocks', (req, res) => {
    db.all('SELECT * FROM stocks', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// GET single stock by symbol
router.get('/stocks/:symbol', (req, res) => {
    db.get('SELECT * FROM stocks WHERE symbol = ?',
    [req.params.symbol], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: 'Stock not found' });
        res.json(row);
    });
});

// POST add new stock
router.post('/stocks', (req, res) => {
    const { symbol, company, price, volume } = req.body;
    if (!symbol || !company || !price || !volume)
        return res.status(400).json({ error: 'All fields required' });

    db.run('INSERT INTO stocks (symbol, company, price, volume) VALUES (?, ?, ?, ?)',
    [symbol, company, price, volume], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, symbol, company, price, volume });
    });
});

// PUT update stock price
router.put('/stocks/:symbol', (req, res) => {
    const { price } = req.body;
    if (!price) return res.status(400).json({ error: 'Price required' });

    db.run('UPDATE stocks SET price = ? WHERE symbol = ?',
    [price, req.params.symbol], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Stock price updated' });
    });
});

// DELETE stock — protected, need JWT token
router.delete('/stocks/:symbol', authenticate, (req, res) => {
    db.run('DELETE FROM stocks WHERE symbol = ?',
    [req.params.symbol], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Stock deleted' });
    });
});

// POST record a trade
router.post('/trades', (req, res) => {
    const { symbol, price, quantity, type } = req.body;
    if (!symbol || !price || !quantity || !type)
        return res.status(400).json({ error: 'All fields required' });

    db.run('INSERT INTO trades (symbol, price, quantity, type) VALUES (?, ?, ?, ?)',
    [symbol, price, quantity, type], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, symbol, price, quantity, type });
    });
});

// GET all trades
router.get('/trades', (req, res) => {
    db.all('SELECT * FROM trades', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

module.exports = router;
