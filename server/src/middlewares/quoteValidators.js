const { query, param, body } = require("express-validator");

const getAllQuotesValidators = [
  query("limit").optional().trim().isInt({ min: 1, max: 50 }),
  query("offset").optional().trim().isInt({ min: 0 }),
  query("author").optional().trim().escape(),
  query("text").optional().trim().escape(),
  query("category")
    .optional()
    .trim()
    .escape()
    .custom((value) =>
      /^[a-z0-9-]+$/.test(value)
        ? Promise.resolve()
        : Promise.reject(
            "Category can only lowercase contain letters and dashes"
          )
    ),
];

const postQuoteValidators = [
  body("text")
    .trim()
    .isString()
    .isLength({ min: 10 })
    .withMessage("Text is required and has to be minimum 10 characters"),
  body("author")
    .trim()
    .isString()
    .isLength({ min: 2, max: 255 })
    .withMessage("Author must be a string from 2 to 255 characters"),
  body("categories")
    .isArray({ min: 1 })
    .withMessage("Categories must be an array with at least one category"),
  body("categories.*")
    .isString()
    .matches(/^[a-z0-9-]+$/)
    .withMessage(
      "Each category must contain only lowercase letters and dashes"
    ),
];

const getRandomQuotesValidators = [
  query("limit").optional().trim().isInt({ min: 1, max: 20 }),
];

const quoteIdParamValidator = param("id")
  .trim()
  .isInt({ min: 1, max: 2147483647 })
  .withMessage("Quote ID must be integer is out of range 1 - 2147483647");

const getSingleQuoteValidators = [quoteIdParamValidator];

const deleteSingleQuoteValidators = [quoteIdParamValidator];

const patchSingleQuoteValidators = [
  quoteIdParamValidator,
  body("text")
    .optional()
    .trim()
    .isString()
    .isLength({ min: 10 })
    .withMessage("Text is required and has to be minimum 10 characters"),
  ,
  body("author")
    .optional()
    .trim()
    .isString()
    .isLength({ min: 2, max: 255 })
    .withMessage("Author must be a string from 2 to 255 characters"),
  ,
  body("categories")
    .optional()
    .isArray({ min: 1 })
    .withMessage("Categories must be an array with at least one category"),
  body("categories.*")
    .optional()
    .isString()
    .matches(/^[a-z0-9-]+$/)
    .withMessage(
      "Each category must contain only lowercase letters and dashes"
    ),
];

module.exports = {
  getAllQuotesValidators,
  postQuoteValidators,
  getRandomQuotesValidators,
  getSingleQuoteValidators,
  deleteSingleQuoteValidators,
  patchSingleQuoteValidators,
};
