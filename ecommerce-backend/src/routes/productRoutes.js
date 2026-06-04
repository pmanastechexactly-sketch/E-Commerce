const express = require('express');
const router = express.Router();
const { getProducts, createProduct } = require('../controllers/productController');
const { protect } = require('../middlewares/authMiddleware');

router.route('/')
    .get(getProducts)
    .post(protect, createProduct); // Only logged-in users can add products for now

module.exports = router;