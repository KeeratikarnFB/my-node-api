const express = require('express');
const mysql = require('mysql2/promise'); 
const path = require('path'); 
const app = express();
const PORT = 3007; // 📍 เปลี่ยน Port หนีตัวเก่าที่ค้างอยู่

app.use(express.json());

// ชี้เป้าโฟลเดอร์ public
app.use(express.static(path.join(__dirname, 'public')));

// บังคับว่าถ้าเข้าหน้าเว็บ ให้ส่งไฟล์ index.html เสมอ
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ตั้งค่า Database
const pool = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: 'Ning@ku76',
    database: 'my_node_db',
    
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const [users] = await pool.query(
            'SELECT * FROM users WHERE username = ? AND password = ?',
            [username, password]
        );
        if (users.length > 0) {
            res.json({ success: true, message: 'Login successful! ✨', user: { id: users[0].id, name: users[0].display_name } });
        } else {
            res.status(401).json({ success: false, message: 'Invalid username or password ❌' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Database error', details: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});