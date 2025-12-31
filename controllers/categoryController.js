const Category = require("../models/Category");
const Product = require('../models/Product')

const addCategoryPageController = (req, res) => {
    res.render("addCategory");
}




// CREATE CATEGORY
const addCategoryController = async (req, res) => {
    try {
        const { name, description } = req.body;
        
        if (!req.user || !req.user.id) {
            return res.redirect('/login');
        }
        
        const userId = req.user.id;

        if (!name) return res.send("Category name is required");

        // Check duplicate for this user
        const exists = await Category.findOne({ name, user: userId });
        if (exists) return res.send("Category already exists");

        const cat = new Category({ name, description, user: userId });
        await cat.save();

        res.redirect("/categories");

    } catch (err) {
        console.log("Add Category Error:", err);
        res.send(`Error creating category: ${err.message}`);
    }
}


// READ ALL CATEGORIES
const getAllCategoriesController = async (req, res) => {
    const userId = req.user.id;
    const categories = await Category.find({ user: userId }).sort({ name: 1 });
    res.render("allCategories", { categories });
}

// READ SINGLE CATEGORY BY ID
const getCategoryByIdController = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        res.status(200).json({ data: category });
    } catch (error) {
        console.log("Get Category Error:", error);
        res.status(500).json({ message: "Server error" });
    }
};


// UPDATE CATEGORY
const updateCategoryController = async (req, res) => {
    try {
        const userId = req.user.id;
        const categoryId = req.params.id;

        // Verify user owns the category
        const category = await Category.findOne({ _id: categoryId, user: userId });
        if (!category) {
            return res.status(404).send("Category not found or access denied");
        }

        await Category.findByIdAndUpdate(categoryId, req.body);
        res.redirect("/categories");
    } catch (err) {
        res.send("Error updating");
    }
};

const editCategoryController = async (req, res) => {
    const userId = req.user.id;
    const categoryId = req.params.id;

    // Verify user owns the category
    const category = await Category.findOne({ _id: categoryId, user: userId });
    if (!category) {
        return res.status(404).send("Category not found or access denied");
    }

    res.render('editCategory', { category });
}

// DELETE CATEGORY
const deleteCategoryController = async (req, res) => {
    try {
        const userId = req.user.id;
        const categoryId = req.params.id;

        // Verify user owns the category
        const category = await Category.findOne({ _id: categoryId, user: userId });
        if (!category) {
            return res.status(404).send("Category not found or access denied");
        }

        await Category.findByIdAndDelete(categoryId);
        res.redirect("/categories");
    } catch (err) {
        res.send("Error deleting category");
    }
};


// find products by category 
const categoryProducts = async (req, res) => {
    const userId = req.user.id;
    const categoryId = req.params.id;

    // Verify user owns the category
    const category = await Category.findOne({ _id: categoryId, user: userId });
    if (!category) {
        return res.status(404).send("Category not found or access denied");
    }

    // Only show products that belong to this user
    const products = await Product.find({ category: categoryId, user: userId });

    res.render("categoryProducts", {
        category,
        products
    });
}


module.exports = { addCategoryPageController, addCategoryController, getAllCategoriesController, getCategoryByIdController, updateCategoryController, deleteCategoryController, editCategoryController, categoryProducts }
