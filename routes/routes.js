const express = require('express');
const authorization = require('../middlewares/authMiddleware');
const authController = require('../controllers/authController')
// const blogController = require('../controllers/blogController');
const controller = require('../controllers/defaultController')
const categoryController = require('../controllers/categoryController')
const upload = require('../middlewares/multer');
const router = express.Router();

router.get('/', authorization.authMiddleware, controller.indexController);

// login --- signup 
// login routes
router.get('/login', authController.loginController);
router.post('/login', authController.loginUser);

// signUp routes 
router.get('/signUp', authController.signUpController)
router.post('/signUp', authController.signUpUser)

//forget password
router.get('/forgotpassword', authController.forgotPasswordController);
router.post('/verifyuser', authController.verifyUserController);
// router.get('/otpverify', authController.otpVerifyController);
router.post('/checkotp', authController.otpVerifyController);
router.post('/resetpassword', authController.resetPasswordController);

//category
router.get('/addcategory', authorization.authMiddleware, categoryController.addCategoryPageController)

// CREATE
router.post('/addcategory', authorization.authMiddleware, categoryController.addCategoryController);

// READ ALL
router.get('/categories', authorization.authMiddleware, categoryController.getAllCategoriesController);

// READ ONE
// router.get('/category/:id', authorization.authMiddleware, categoryController.getCategoryByIdController);

// UPDATE
router.get('/editcategory/:id', authorization.authMiddleware, categoryController.editCategoryController);

router.post('/updatecategory/:id', authorization.authMiddleware, categoryController.updateCategoryController);

// DELETE
router.post('/deletecategory/:id', authorization.authMiddleware, categoryController.deleteCategoryController);

// routes/routes.js
router.get("/category/:id", authorization.authMiddleware, categoryController.categoryProducts);

router.get('/logout', authController.logOutController);

module.exports = router;

