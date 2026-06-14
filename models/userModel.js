

let users = [
    { id: 1, ad: 'Ahmet Yılmaz',  email: 'ahmet@example.com'  },
    { id: 2, ad: 'Ayşe Demir',    email: 'ayse@example.com'   },
    { id: 3, ad: 'Mehmet Kaya',   email: 'mehmet@example.com' }
];
let sonrakiId = 4;


function hepsiniGetir() {
    return users;
}


function idIleGetir(id) {
    return users.find(u => u.id === Number(id));
}


function ekle({ ad, email }) {
    const yeni = { id: sonrakiId++, ad, email };
    users.push(yeni);
    return yeni;
}


function guncelle(id, { ad, email }) {
    const user = idIleGetir(id);
    if (!user) return null;
    if (ad)    user.ad    = ad;
    if (email) user.email = email;
    return user;
}


function sil(id) {
    const oncekiUzunluk = users.length;
    users = users.filter(u => u.id !== Number(id));
    return users.length < oncekiUzunluk;
}

module.exports = { hepsiniGetir, idIleGetir, ekle, guncelle, sil };
