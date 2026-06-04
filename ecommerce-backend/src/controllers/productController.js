const Product = require('../models/productModel');

// @desc    Get all products
// @route   GET /api/products
const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create a product
// @route   POST /api/products
// const createProduct = async (req, res) => {
//     try {
//         const product = await Product.create(req.body);
//         res.status(201).json(product);
//     } catch (error) {
//         res.status(400).json({ message: 'Invalid product data' });
//     }
// };
const createProduct = async (req, res) => {
    try {
        const { name, description, price, category, countInStock } = req.body;
        
        // Map the uploaded file paths to strings
        const imagePaths = req.files.map(file => `/uploads/${file.filename}`);

        const product = await Product.create({
            name,
            description,
            price,
            category,
            countInStock,
            images: imagePaths
        });

        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: 'Invalid product data', error: error.message });
    }
};

module.exports = { getProducts, createProduct };