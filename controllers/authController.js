const bcrypt = require('bcryptjs');
const db = require('../config/db');
const speakeasy = require('speakeasy');
const qrcode = require('qrcode');
const jwt = require('jsonwebtoken');
// 1. دالة التسجيل
exports.register = async (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: 'Please provide name, email, and password.' });
    }

    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const userRole = role || 'User';

        const sql = `INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`;
        db.run(sql, [name, email, hashedPassword, userRole], function(err) {
            if (err) {
                return res.status(400).json({ error: 'Email already exists or database error.' });
            }
            res.status(201).json({
                message: 'User registered successfully!',
                userId: this.lastID
            });
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error during registration.' });
    }
};

// 2. دالة توليد الباركود (بدون استخدام await لتفادي أي أخطاء)
exports.generateQR = (req, res) => {
    const email = req.params.email;

    const secret = speakeasy.generateSecret({
        name: `SecureAuthSystem (${email})`
    });

    db.run(`UPDATE users SET two_factor_secret = ? WHERE email = ?`, [secret.base32, email], function(err) {
        if (err) {
            return res.status(500).send('Database error');
        }
        if (this.changes === 0) {
            return res.status(404).send('User not found. Please register first.');
        }

        // استخدام الطريقة المباشرة لتوليد الباركود
        qrcode.toDataURL(secret.otpauth_url, (err, qrImage) => {
            if (err) {
                return res.status(500).send('Error generating QR code');
            }
            
            res.send(`
                <div style="text-align: center; font-family: Arial; margin-top: 50px;">
                    <h2>Scan this QR Code with Google or Microsoft Authenticator</h2>
                    <img src="${qrImage}" alt="QR Code" style="width: 250px; height: 250px;">
                    <p>Secret Key (if you can't scan): <b>${secret.base32}</b></p>
                </div>
            `);
        });
    });
};

exports.login = (req, res) => {
    const { email, password, code } = req.body;

    if (!email || !password || !code) {
        return res.status(400).json({ error: 'Please provide email, password, and 2FA code.' });
    }

    db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, user) => {
        if (err) return res.status(500).json({ error: 'Database error.' });
        if (!user) {
            console.log('❌ Login Fail: User not found');
            return res.status(404).json({ error: 'User not found.' });
        }

        // Check password [cite: 25]
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log('❌ Login Fail: Wrong Password');
            return res.status(400).json({ error: 'Invalid email or password.' });
        }

        // Check 2FA [cite: 43, 44]
        const verified = speakeasy.totp.verify({
            secret: user.two_factor_secret,
            encoding: 'base32',
            token: code,
            window: 1 // بيدينا سماحية 30 ثانية قبل أو بعد عشان لو الوقت مش مظبوط بالملي
        });

        if (!verified) {
            console.log('❌ Login Fail: 2FA Code Incorrect');
            return res.status(400).json({ error: 'Invalid 2FA code.' });
        }

        // Success! Generate Token [cite: 46, 48]
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        console.log('✅ Login Success for:', email);
        res.status(200).json({ message: 'Login successful!', token: token });
    });
};