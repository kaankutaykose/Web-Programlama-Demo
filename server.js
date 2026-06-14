

const express = require('express');
const path    = require('path');

const userRoutes = require('./routes/userRoutes');

const app  = express();
const PORT = 3000;

// --- Middleware ---
app.use(express.json()); // gelen isteklerdeki JSON veriyi otomatik olarak parse eder

app.use(express.static(path.join(__dirname, 'public'))); // Front-end burdan ayağa kalkıyor


app.use('/api/users', userRoutes); // /api/users ile başlayan istekler userRoutes'a yönlendirilir


app.listen(PORT, () => {
    console.log(`Sunucu calisiyor: http://localhost:${PORT}`);
});
