

const express = require('express');
const router  = express.Router();
const userController = require('../controllers/userController');

router.get   ('/',     userController.listele);
router.get   ('/:id',  userController.getir);
router.post  ('/',     userController.olustur);
router.put   ('/:id',  userController.guncelle);
router.delete('/:id',  userController.sil);

module.exports = router;
