const db = require('../config/db');

const getSummary = (req, res) => {
    // This SQL query calculates totals in one go
    const sql = `
        SELECT 
            SUM(CASE WHEN type = 'INCOME' THEN amount ELSE 0 END) as totalIncome,
            SUM(CASE WHEN type = 'EXPENSE' THEN amount ELSE 0 END) as totalExpense
        FROM records
    `;

    db.get(sql, [], (err, row) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to generate summary' });
        }

        // Default to 0 if the database is empty
        const income = row.totalIncome || 0;
        const expense = row.totalExpense || 0;
        const netBalance = income - expense;

        res.status(200).json({
            totalIncome: income,
            totalExpenses: expense,
            netBalance: netBalance
        });
    });
};

module.exports = { getSummary };