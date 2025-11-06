const { query, param } = require("express-validator");

const getCategoriesValidators = [
  query("limit").optional().trim().isInt({ min: 1, max: 50 }),
  query("offset").optional().trim().isInt({ min: 0 }),
  query("name")
    .optional()
    .trim()
    .escape()
    .custom((value) =>
      /^[a-z0-9-]+$/i.test(value) // Allowed any letters and dashes
        ? Promise.resolve()
        : Promise.reject("Category can only contain letters and dashes")
    ),
];

const getCategoryByIdValidators = [param("id").trim().isInt({ min: 1 })];

module.exports = { getCategoriesValidators, getCategoryByIdValidators };
