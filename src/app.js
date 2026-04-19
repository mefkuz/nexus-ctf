const express = require('express');
const nunjucks = require('nunjucks');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// The secret key that was "leaked" in the git commit
const JWT_SECRET = 'super_secret_nexus_key_99';

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Expose the .git directory (Vulnerability 1: Git Leakage)
app.use('/.git', express.static(path.join(__dirname, '.git')));
app.use(express.static('public'));

// Configure Nunjucks
nunjucks.configure('views', {
    autoescape: true,
    express: app
});

app.get('/', (req, res) => {
    res.redirect('/index.html');
});

// Basic Login to get a low-privilege JWT
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    // Accept any login for demo purposes, give them a "guest" token
    if (username && password) {
        const token = jwt.sign({ username: username, role: 'analyst' }, JWT_SECRET, { expiresIn: '1h' });
        res.cookie('token', token, { httpOnly: true });
        return res.redirect('/dashboard.html');
    }
    res.redirect('/index.html?error=1');
});

// Middleware to check JWT
function requireAuth(req, res, next) {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).send('Yetkisiz erişim. Token bulunamadı.');
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).send('Geçersiz veya süresi dolmuş token.');
    }
}

// Stage 2: Admin Gateway
app.get('/soc-admin', requireAuth, (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).send(`
            <h1>Erişim Reddedildi (403)</h1>
            <p>Mevcut Rol: ${req.user.role}</p>
            <p>Sadece <strong>admin</strong> rolüne sahip kullanıcılar SOC Yönetim Paneline erişebilir.</p>
        `);
    }

    res.send(`
        <html>
        <head><title>SOC Admin Paneli</title></head>
        <body style="background-color: #0f172a; color: #10b981; font-family: monospace; padding: 20px;">
            <h1>Nexus SOC Admin Portalı</h1>
            <p>Hoş geldin, Baş Yönetici ${req.user.username}.</p>
            <div style="border: 1px solid #10b981; padding: 15px; margin-top: 20px;">
                <h3>Alarm Şablonu Test Aracı (Beta)</h3>
                <form action="/soc-admin/template" method="POST">
                    <label>Nunjucks Şablonu:</label><br>
                    <textarea name="templateString" rows="5" cols="50" style="background:#1e293b; color:#fff;">Kritik Uyarı: İhlal Tespit Edildi!</textarea><br><br>
                    <button type="submit" style="background:#10b981; color:#0f172a; padding:5px 15px;">Şablonu Oluştur</button>
                </form>
            </div>
        </body>
        </html>
    `);
});

// Stage 3: SSTI Vulnerability
app.post('/soc-admin/template', requireAuth, (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).send('Erişim Reddedildi.');
    }

    const { templateString } = req.body;

    if (!templateString) {
        return res.status(400).send('Şablon verisi eksik.');
    }

    try {
        // VULNERABILITY 3: Server-Side Template Injection (SSTI)
        // Directly rendering user input using Nunjucks without sanitization
        const renderedOutput = nunjucks.renderString(templateString, {});
        res.send(`
            <body style="background-color: #0f172a; color: #10b981; font-family: monospace; padding: 20px;">
                <h3>Şablon Çıktısı:</h3>
                <div style="border: 1px dashed #10b981; padding: 10px;">
                    ${renderedOutput}
                </div>
                <br><a href="/soc-admin" style="color:#60a5fa;">Geri Dön</a>
            </body>
        `);
    } catch (err) {
        res.status(500).send('Şablon işlenirken hata oluştu: ' + err.message);
    }
});

// Easter Egg Routes
app.get('/easter-egg', (req, res) => {
    res.send("CTF{j0k3s_0n_y0u_th1s_1s_4_f4k3_fl4g}");
});

app.listen(PORT, () => {
    console.log(`Nexus SOC Server running on port ${PORT}`);
});
