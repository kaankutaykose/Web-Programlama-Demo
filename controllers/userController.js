

const userModel = require('../models/userModel');

// GET /api/users
function listele(req, res) {
    const users = userModel.hepsiniGetir();
    res.json(users);
}

// GET /api/users/id
function getir(req, res) {
    const user = userModel.idIleGetir(req.params.id);
    if (!user) {
        return res.status(404).json({ hata: 'Kullanıcı bulunamadı' });
    }
    res.json(user);
}

// POST /api/users
function olustur(req, res) {
    const { ad, email } = req.body;
    if (!ad || !email) {
        return res.status(400).json({ hata: 'Ad ve email zorunludur' });
    }
    const yeni = userModel.ekle({ ad: ad.trim(), email: email.trim() });
    res.status(201).json(yeni);
}

// PUT /api/users/id
function guncelle(req, res) {
    const guncel = userModel.guncelle(req.params.id, req.body);
    if (!guncel) {
        return res.status(404).json({ hata: 'Kullanıcı bulunamadı' });
    }
    res.json(guncel);
}

// DELETE /api/users/id
function sil(req, res) {
    const silindi = userModel.sil(req.params.id);
    if (!silindi) {
        return res.status(404).json({ hata: 'Kullanıcı bulunamadı' });
    }
    res.status(200).json("Kullanıcı Silindi");
}

module.exports = { listele, getir, olustur, guncelle, sil }; // Controller fonksiyonları, route'larda kullanılmak üzere burada tanımlanır ve export edilir
