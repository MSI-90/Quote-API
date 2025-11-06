const { Op } = require("sequelize");
const sequelize = require("../config/database");
const Quote = require("../models/Qoute");
const Category = require("../models/Category");

const attributes = { exclude: ["createdAt", "updatedAt"] };
const includeCategoryConfig = {
  model: Category,
  attributes: ["name"],
  through: { attributes: [] },
};

const findQuotes = async ({ limit, offset, author, text, category }) => {
  const whereClause = {};
  if (author) whereClause.author = { [Op.iLike]: `%${author}%` };
  if (text) whereClause.text = { [Op.iLike]: `%${text}%` };

  const quotes = await Quote.findAll({
    limit,
    offset,
    order: [["id", "ASC"]],
    attributes,
    include: {
      ...includeCategoryConfig,
      where: category ? { name: category } : {},
    },
    where: whereClause,
  });

  // TODO: try to find the way to filter by category name and find
  // names of all categories for the quote in one DB request
  if (!category) {
    return quotes;
  } else {
    const quotesIds = quotes.map((quote) => quote.id);
    const quotesByIds = await Quote.findAll({
      attributes,
      order: [["id", "ASC"]],
      include: includeCategoryConfig,
      where: { id: quotesIds },
    });
    return quotesByIds;
  }
};

const findRandomQuotes = async (limit) =>
  await Quote.findAll({
    attributes,
    limit,
    order: sequelize.random(),
    include: includeCategoryConfig,
  });

const findSingleQuote = async (id) =>
  await Quote.findByPk(id, {
    attributes,
    include: includeCategoryConfig,
  });

const findOrCreateCategories = async (categorynames, transaction) =>
  await Promise.all(
    categorynames.map((name) =>
      Category.findOrCreate({
        where: { name },
        transaction: transaction,
      }).then(([category]) => category)
    )
  );

const createQuote = async ({ text, author, categories }) => {
  const id = await sequelize.transaction(async (t) => {
    const quote = await Quote.create({ text, author }, { transaction: t });
    const categoryInstances = await findOrCreateCategories(categories, t);
    await quote.setCategories(categoryInstances, { transaction: t });

    return quote.id;
  });
  return await findSingleQuote(id);
};

const deleteSingleQuote = async ({ quoteId }) => {
  const count = await Quote.destroy({ where: { id: quoteId } });
  if (count) return quoteId;
};

const modifyedQuote = async (id, { text, author, categories }) => {
  let quote;
  if (id) quote = await Quote.findByPk(id);
  if (!quote) return null;

  await sequelize.transaction(async (t) => {
    let categoryInstances;
    if (text) quote.text = text;
    if (author) quote.author = author;
    if (text || author) await quote.save({ transaction: t });

    if (categories) {
      categoryInstances = await findOrCreateCategories(categories, t);
      await quote.setCategories(categoryInstances, { transaction: t });
    }
  });

  return await findSingleQuote(id);
};

module.exports = {
  findQuotes,
  findRandomQuotes,
  findSingleQuote,
  createQuote,
  deleteSingleQuote,
  modifyedQuote,
};
