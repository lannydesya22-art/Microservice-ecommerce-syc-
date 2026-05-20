const pool = require('../config/db');

const TransactionModel = {
    createTransaction: async (customerId, totalAmount, status = 'pending') => {
        const [result] = await pool.execute(
            'INSERT INTO transactions (customer_id, total_amount, status) VALUES (?, ?, ?)',
            [customerId, totalAmount, status]
        );
        return result.insertId;
    },
    addTransactionItem: async (transactionId, productId, quantity, pricePerItem) => {
        const [result] = await pool.execute(
            'INSERT INTO transaction_items (transaction_id, product_id, quantity, price_per_item) VALUES (?, ?, ?, ?)',
            [transactionId, productId, quantity, pricePerItem]
        );
        return result.insertId;
    },
    findById: async (id) => {
        const [rows] = await pool.execute(
            `SELECT t.*, ti.id AS item_id, ti.product_id, ti.quantity, ti.price_per_item
             FROM transactions t
             LEFT JOIN transaction_items ti ON t.id = ti.transaction_id
             WHERE t.id = ?`,
            [id]
        );
        return rows;
    },
    findByCustomerId: async (customerId) => {
        const [rows] = await pool.execute(
            `SELECT t.*, ti.id AS item_id, ti.product_id, ti.quantity, ti.price_per_item
             FROM transactions t
             LEFT JOIN transaction_items ti ON t.id = ti.transaction_id
             WHERE t.customer_id = ?`,
            [customerId]
        );
        return rows;
    },
    getAll: async () => {
        const [rows] = await pool.execute(
            `SELECT t.*, ti.id AS item_id, ti.product_id, ti.quantity, ti.price_per_item
             FROM transactions t
             LEFT JOIN transaction_items ti ON t.id = ti.transaction_id
             ORDER BY t.transaction_date DESC`
        );
        return rows;
    },
    updateStatus: async (id, status) => {
        const [result] = await pool.execute(
            'UPDATE transactions SET status = ? WHERE id = ?',
            [status, id]
        );
        return result.affectedRows;
    },
    delete: async (id) => {
        const [result] = await pool.execute('DELETE FROM transactions WHERE id = ?', [id]);
        return result.affectedRows;
    }
};
module.exports = TransactionModel;