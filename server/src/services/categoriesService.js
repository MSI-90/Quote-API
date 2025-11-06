const Category = require("../models/Category");
const { Op } = require("sequelize");
const attributes = { exclude: ["createdAt", "updatedAt"] };

const findCategories = async ({ limit, offset, name }) => {
  const whereClause = {};
  if (name) whereClause.name = { [Op.iLike]: `%${name}%` };
  const categories = await Category.findAll({
    limit,
    offset,
    order: [["id", "ASC"]],
    attributes,
    where: whereClause,
  });
  return categories;
};

const findSingleCategory = async (id) =>
  await Category.findByPk(id, {
    attributes,
  });

module.exports = {
  findCategories,
  findSingleCategory,
};
