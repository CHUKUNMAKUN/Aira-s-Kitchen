const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// POST Route: Save a new booking
app.post('/api/book', (req, res) => {
    const { name, phone, email, date, time, guests, table_number, requests } = req.body;

    // Basic validation
    if (!name || !phone || !email || !date || !time || !guests || !table_number) {
        return res.status(400).json({ error: 'Please provide all required fields' });
    }

    try {
        const stmt = db.prepare(`
            INSERT INTO bookings (name, phone, email, date, time, guests, table_number, requests)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `);
        
        const result = stmt.run(name, phone, email, date, time, guests, table_number, requests || '');
        
        res.status(201).json({ 
            message: "Table booked successfully!", 
            bookingId: result.lastInsertRowid 
        });
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).json({ error: 'Failed to save booking to database' });
    }
});

// GET Route: Return all bookings
app.get('/api/bookings', (req, res) => {
    try {
        const stmt = db.prepare('SELECT * FROM bookings ORDER BY created_at DESC');
        const bookings = stmt.all();
        res.json(bookings);
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).json({ error: 'Failed to retrieve bookings' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
