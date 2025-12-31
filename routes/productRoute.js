


const express = require('express');
const productController = require('../controllers/productController');
const authorization = require('../middlewares/authMiddleware');
const upload = require('../middlewares/multer');
const router = express.Router();



// GET all products
router.get('/products', authorization.authMiddleware, productController.getAllProductsController);

// GET add product page
router.get('/addProduct', authorization.authMiddleware, productController.addProductController);

// POST form submit
router.post("/addProduct", authorization.authMiddleware, upload.single('image'), productController.addProduct);

// EDIT PRODUCT
router.get('/editproduct/:id', authorization.authMiddleware, productController.editProductController);

// UPDATE PRODUCT
router.post("/updateproduct/:id", authorization.authMiddleware, upload.single('image'), productController.updateProductController);

// DELETE PRODUCT
router.post('/deleteproduct/:id', authorization.authMiddleware, productController.deleteProductController);

module.exports = router;
