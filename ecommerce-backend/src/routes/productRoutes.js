const express = require('express');
const router = express.Router();
const { getProducts, createProduct } = require('../controllers/productController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.route('/')
    .get(getProducts)
    .post(protect,upload.array('images', 5), createProduct); // Only logged-in users can add products for now

module.exports = router;