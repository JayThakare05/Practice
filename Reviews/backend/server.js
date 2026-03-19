const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MySQL connection pool (without database first to ensure it exists)
const getPool = (withDB = true) => mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: withDB ? (process.env.DB_NAME || 'review_db') : undefined
});

let pool = getPool();

// Initialize database (create database and table if not exists)
async function initDB() {
    try {
        const tempPool = getPool(false);
        const [dbCheck] = await tempPool.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'review_db'}`);
        await tempPool.end();
        
        const connection = await pool.getConnection();
        await connection.query(`
            CREATE TABLE IF NOT EXISTS reviews (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                rating INT NOT NULL,
                comment TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('Database and table initialized successfully');
        connection.release();
    } catch (err) {
        console.error('Database initialization error:', err.message);
    }
}


initDB();

// Get all reviews
app.get('/api/reviews', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM reviews ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add a review
app.post('/api/reviews', async (req, res) => {
    const { name, rating, comment } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO reviews (name, rating, comment) VALUES (?, ?, ?)',
            [name, rating, comment]
        );
        res.status(201).json({ id: result.insertId, name, rating, comment });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update a review
app.put('/api/reviews/:id', async (req, res) => {
    const { id } = req.params;
    const { name, rating, comment } = req.body;
    try {
        await pool.query(
            'UPDATE reviews SET name = ?, rating = ?, comment = ? WHERE id = ?',
            [name, rating, comment, id]
        );
        res.json({ id, name, rating, comment });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete a review
app.delete('/api/reviews/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM reviews WHERE id = ?', [id]);
        res.status(204).end();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});

