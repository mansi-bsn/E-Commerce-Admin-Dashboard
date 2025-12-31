

const Product = require('../models/Product');
const Category = require('../models/Category');


const addProductController = async (req, res) => {
    if (!req.user || !req.user.id) {
        return res.redirect('/login');
    }
    
    const userId = req.user.id;
    
    // Only show categories that belong to this user
    const categories = await Category.find({ user: userId }).sort({ name: 1 });
    
    let user = req.user;
    res.render('addProduct', {Product, categories});
}



const addProduct = async (req, res) => {
    try {
        const { title, price, category } = req.body;
        const userId = req.user.id;

        // Verify the category belongs to this user
        const categoryExists = await Category.findOne({ _id: category, user: userId });
        if (!categoryExists) {
            return res.status(400).send("Invalid category selected");
        }

        // Handle file upload
        let imagePath = null;
        if (req.file) {
            imagePath = req.file.path;
        }

        const product = new Product({
            title,
            price,
            category,
            user: userId,  // Associate product with logged-in user
            image: imagePath
        });

        await product.save();

        res.redirect("/");
    } catch (error) {
        console.log("Add Product Error:", error);
        res.send("Error creating product");
    }
}


// GET ALL PRODUCTS
const getAllProductsController = async (req, res) => {
    try {
        const userId = req.user.id;
        
        // Only show products that belong to this user
        const products = await Product.find({ user: userId })
            .populate('category', 'name')
            .sort({ createdAt: -1 });

        res.render("allProducts", { products });
    } catch (error) {
        console.log("Get Products Error:", error);
        res.send("Error fetching products");
    }
}

// GET SINGLE PRODUCT BY ID
const getProductByIdController = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id).populate('category', 'name');

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ data: product });
    } catch (error) {
        console.log("Get Product Error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// EDIT PRODUCT PAGE
const editProductController = async (req, res) => {
    try {
        const userId = req.user.id;
        const productId = req.params.id;

        // Verify user owns the product
        const product = await Product.findOne({ _id: productId, user: userId });
        if (!product) {
            return res.status(404).send("Product not found or access denied");
        }

        // Get categories for the dropdown
        const categories = await Category.find({ user: userId }).sort({ name: 1 });

        res.render('editProduct', { product, categories });
    } catch (error) {
        console.log("Edit Product Error:", error);
        res.send("Error loading product for editing");
    }
}

// UPDATE PRODUCT
const updateProductController = async (req, res) => {
    try {
        const userId = req.user.id;
        const productId = req.params.id;

        // Verify user owns the product
        const product = await Product.findOne({ _id: productId, user: userId });
        if (!product) {
            return res.status(404).send("Product not found or access denied");
        }

        // Handle file upload if new image provided
        let imagePath = product.image; // Keep existing image by default
        if (req.file) {
            imagePath = req.file.path;
        }

        const updateData = {
            ...req.body,
            image: imagePath
        };

        await Product.findByIdAndUpdate(productId, updateData);
        res.redirect("/products");
    } catch (err) {
        console.log("Update Product Error:", err);
        res.send("Error updating product");
    }
}

// DELETE PRODUCT
const deleteProductController = async (req, res) => {
    try {
        const userId = req.user.id;
        const productId = req.params.id;

        // Verify user owns the product
        const product = await Product.findOne({ _id: productId, user: userId });
        if (!product) {
            return res.status(404).send("Product not found or access denied");
        }

        await Product.findByIdAndDelete(productId);
        res.redirect("/products");
    } catch (err) {
        console.log("Delete Product Error:", err);
        res.send("Error deleting product");
    }
}


module.exports = { 
    addProductController, 
    addProduct, 
    getAllProductsController, 
    getProductByIdController,
    editProductController,
    updateProductController,
    deleteProductController 
}
