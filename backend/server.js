import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Set up MySQL Connection Pool
const db = mysql.createPool({
    host: 'localhost',
    user: 'root', // Adjust to your specific MySQL username if not root
    password: 'Dhanush@7777',
    database: 'smartshieldai',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test Database Connection and Initialize Tables On Boot
db.getConnection()
    .then(async (connection) => {
        console.log('📦 Connected to MySQL Database: SmartShieldAI');
        
        try {
            console.log('⚙️ Initializing Tables...');
            // Create Users Table
            await connection.query(`
                CREATE TABLE IF NOT EXISTS users (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(255) NOT NULL,
                    email VARCHAR(255) UNIQUE NOT NULL,
                    password VARCHAR(255) NOT NULL,
                    role VARCHAR(100) DEFAULT 'Delivery Partner',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            `);
            
            // Create Alerts Table
            await connection.query(`
                CREATE TABLE IF NOT EXISTS alerts (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    type VARCHAR(50),
                    title VARCHAR(255),
                    description TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            `);

            // Seed Demo User if not exists
            const [rows] = await connection.query('SELECT * FROM users WHERE email = ?', ['demo@smartshield.ai']);
            if (rows.length === 0) {
                await connection.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', 
                ['Demo User', 'demo@smartshield.ai', 'demo', 'Delivery Partner']);
                console.log('👤 Seeded Demo User Account');
            }
            
            console.log('✅ MySQL Database fully synced and ready!');
        } catch (tableErr) {
            console.error('❌ Table Creation Error:', tableErr.message);
        } finally {
            connection.release();
        }
    })
    .catch(err => {
        console.error('❌ Failed to connect to MySQL:', err.message);
        console.error('Please ensure your local MySQL server is running!');
    });

app.get('/api/health', (req, res) => {
    res.json({ status: 'Platform is online', timestamp: new Date() });
});

// Authentication endpoint linked strictly to MySQL Data
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    
    try {
        const [rows] = await db.query('SELECT id, name, email, role FROM users WHERE email = ? AND password = ?', [email, password]);
        
        if (rows.length > 0) {
            res.json({
                message: 'Login successful',
                user: rows[0]
            });
        } else {
            res.status(401).json({ message: 'Invalid credentials. User not found in MySQL Database.' });
        }
    } catch (dbErr) {
        console.error("Login MySQL Error:", dbErr);
        res.status(500).json({ error: 'Internal Server Error during database query' });
    }
});

app.post('/api/auth/register', async (req, res) => {
    const { name, email, password } = req.body;
    
    try {
        const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'Email is already registered' });
        }
        
        const [result] = await db.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', [name, email, password, 'Delivery Partner']);
        
        res.status(201).json({
            message: 'Account created successfully',
            user: { id: result.insertId, name, email, role: 'Delivery Partner' }
        });
    } catch (dbErr) {
        console.error("Register MySQL Error:", dbErr);
        res.status(500).json({ error: 'Internal Server Error during registration' });
    }
});

app.get('/api/alerts', (req, res) => {
    res.json([
        { id: 101, type: "danger", title: "Severe Flood Warning", desc: "Sector 7 is experiencing severe waterlogging." },
        { id: 102, type: "warning", title: "AQI Spike", desc: "PM2.5 above 300. Masks required." }
    ]);
});

app.get('/api/insurance/status/:workerId', (req, res) => {
    res.json({
        workerId: req.params.workerId,
        coverage_active: true,
        protected_earnings: 1240.00,
        recent_payout: 45.00
    });
});

app.listen(PORT, () => {
    console.log(`✅ SmartShield API server running on port ${PORT}`);
});
