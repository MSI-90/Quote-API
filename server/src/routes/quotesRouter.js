const express = require("express");
const router = express.Router();
const quotesController = require("../controllers/quotesController");
const validationErrorHandler = require("../middlewares/validationErrorHandler");
const quoteValidators = require("../middlewares/quoteValidators");

// Route to get all auotes
router.get(
  "/",
  quoteValidators.getAllQuotesValidators,
  validationErrorHandler,
  quotesController.getAllQuotes
);

// Route to create new route
router.post(
  "/",
  quoteValidators.postQuoteValidators,
  validationErrorHandler,
  quotesController.postQuote
);

// Route to get several random quotes
router.get(
  "/random",
  quoteValidators.getRandomQuotesValidators,
  validationErrorHandler,
  quotesController.getRandomQuotes
);

// Route to get specific quote by ID
router.get(
  "/:id",
  quoteValidators.getSingleQuoteValidators,
  validationErrorHandler,
  quotesController.getQuoteById
);

// Router to delete specific quote by ID
router.delete(
  "/:id",
  quoteValidators.deleteSingleQuoteValidators,
  validationErrorHandler,
  quotesController.deleteQuoteById
);

// Router to modify specific quote by ID
router.patch(
  "/:id",
  quoteValidators.patchSingleQuoteValidators,
  validationErrorHandler,
  quotesController.patchQuoteById
);

module.exports = router;
