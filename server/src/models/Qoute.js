const { DataTypes } = require("sequelize");
const sequelise = require("../config/database");
const QuoteCategory = require("./QuoteCategory");
const Category = require("./Category");

const afterFind = (results) => {
  if (results) {
    const quotes = Array.isArray(results) ? results : [results];
    quotes.forEach((quote) => {
      if (quote.Categories) {
        quote.dataValues.categories = quote.Categories.map(
          (category) => category.name
        );
        delete quote.dataValues.Categories;
      }
    });
  }
};

const Quote = sequelise.define(
  "Quote",
  {
    text: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    author: {
      type: DataTypes.STRING,
    },
  },
  {
    hooks: { afterFind },
  }
);

Quote.belongsToMany(Category, { through: QuoteCategory });
Category.belongsToMany(Quote, { through: QuoteCategory });

module.exports = Quote;
