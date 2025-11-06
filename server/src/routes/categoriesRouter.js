const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoriesController");
const validationErrorHandler = require("../middlewares/validationErrorHandler");
const categoryValidator = require("../middlewares/categoryValidators");

// Route to get all categories
router.get(
  "/",
  categoryValidator.getCategoriesValidators,
  validationErrorHandler,
  categoryController.getCategories
);

// Route to get a specific category
router.get(
  "/:id",
  categoryValidator.getCategoryByIdValidators,
  validationErrorHandler,
  categoryController.getCategoryById
);

module.exports = router;
