const {
  findQuotes,
  findRandomQuotes,
  findSingleQuote,
  createQuote,
  deleteSingleQuote,
  modifyedQuote,
} = require("../services/quoteServices");

const syncErrorHandler = require("../utils/syncErrorHandler");

const getAllQuotes = syncErrorHandler(async (req, res) => {
  const { limit = 5, offset = 0, author, text, category } = req.query;
  const quotes = await findQuotes({ limit, offset, author, text, category });
  res.json(quotes);
});

const getRandomQuotes = syncErrorHandler(async (req, res) => {
  const { limit = 3 } = req.query;
  const quotes = await findRandomQuotes(limit);
  res.json(quotes);
});

const getQuoteById = syncErrorHandler(async (req, res) => {
  const quoteId = req.params.id;
  const quote = await findSingleQuote(quoteId);
  if (quote) res.json(quote);
  else res.status(404).json({ message: `Quote with ID ${quoteId} not found` });
});

const postQuote = syncErrorHandler(async (req, res) => {
  const { text, author, categories } = req.body;
  const quote = await createQuote({
    text,
    author,
    categories,
  });
  res.status(200).json(quote);
});

const deleteQuoteById = syncErrorHandler(async (req, res) => {
  const quoteId = req.params.id;
  const deletedQuote = await deleteSingleQuote({ quoteId });
  if (deletedQuote) res.status(204).send();
  else res.status(404).json({ message: `Quote with ID ${quoteId} not found` });
});

const patchQuoteById = syncErrorHandler(async (req, res) => {
  const quoteId = req.params.id;
  const { author, text, categories } = req.body;
  const patchedQuote = await modifyedQuote(quoteId, {
    author,
    text,
    categories,
  });
  if (patchedQuote) res.status(200).json(patchedQuote);
  else res.status(404).json({ message: `Quote with ID ${quoteId} not found` });
});

module.exports = {
  getAllQuotes,
  getRandomQuotes,
  getQuoteById,
  postQuote,
  deleteQuoteById,
  patchQuoteById,
};
