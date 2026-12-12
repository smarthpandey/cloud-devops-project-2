const express = require('express');
const mysql = require('mysql2/promise');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello Kutkut! Automatic CI/CD Project Running!');
});

app.get('/db', async (req, res) => {
    try {
        const db = await mysql.createConnection({
            host: 'db',
            user: 'root',
            password: 'kutkut123',
            database: 'kutkut_db'
        });

        const [rows] = await db.query('SELECT NOW() AS time');
        await db.end();

        res.json({ status: 'Connected to MySQL', data: rows });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, '0.0.0.0', () => {
    console.log('App running on port 3000');
});
