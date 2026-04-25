const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const db = require('./config/db');

dotenv.config();
const app = express();

// 1. Middlewares
app.use(express.json());

// 2. Linking the 'public' folder to the server
// Any file inside this folder (like setup-2fa.html) is now "connected"
app.use(express.static(path.join(__dirname, 'public')));

// 3. Auth and Protected Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

app.use('/api/auth', authRoutes);
app.use('/api', userRoutes);

// 4. THE MASTER ROUTE: Opening Register page by default
// Now http://localhost:3000/ will open register.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'register.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`[SERVER] Running on http://localhost:${PORT}`);
    console.log(`[HINT] Default page is now: Register`);
});