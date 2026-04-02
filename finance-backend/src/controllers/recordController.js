const db = require('../config/db');

// Create a new financial record
const createRecord = (req, res) => {
    const { amount, type, category, date, description } = req.body;
    const userId = req.user.id; // Comes from our auth middleware

    if (!amount || !type || !category || !date) {
        return res.status(400).json({ error: 'Amount, type, category, and date are required' });
    }

    const sql = `INSERT INTO records (amount, type, category, date, description, user_id) VALUES (?, ?, ?, ?, ?, ?)`;
    
    db.run(sql, [amount, type.toUpperCase(), category, date, description, userId], function(err) {
        if (err) {
            return res.status(500).json({ error: 'Failed to create record' });
        }
        res.status(201).json({ message: 'Record created successfully', recordId: this.lastID });
    });
};

// Get all records (with basic filtering)
const getRecords = (req, res) => {
    // Optional query parameters for filtering (e.g., ?type=INCOME)
    const { type, category } = req.query;
    
    let sql = `SELECT * FROM records WHERE 1=1`;
    const params = [];

    if (type) {
        sql += ` AND type = ?`;
        params.push(type.toUpperCase());
    }
    if (category) {
        sql += ` AND category = ?`;
        params.push(category);
    }

    sql += ` ORDER BY date DESC`;

    db.all(sql, params, (err, rows) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to fetch records' });
        }
        res.status(200).json({ data: rows });
    });
};

module.exports = { createRecord, getRecords };