
const Category = require('../models/Category');
const Product = require('../models/Product');
// const Order = require('../models/Order'); // future
// const User = require('../models/User');   // future

const indexController = async (req, res) => {
    try {
        const userId = req.user.id;
        
        // Count only categories and products belonging to this user
        const categoryCount = await Category.countDocuments({ user: userId });
        const productCount = await Product.countDocuments({ user: userId });

        // jab tak models nahi bane
        const orderCount = 0;
        const userCount = 0;

        res.render("index", {
            categoryCount,
            productCount,
            orderCount,
            userCount
        });

    } catch (error) {
        console.log("Index Controller Error:", error);
        res.send("Dashboard error");
    }
};

module.exports = { indexController };
