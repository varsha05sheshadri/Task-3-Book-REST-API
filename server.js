const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Built-in Express middleware to read JSON request bodies.
app.use(express.json());

// In-memory book collection (no database is used).
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
  { id: 2, title: "Wings of Fire", author: "A. P. J. Abdul Kalam" },
  { id: 3, title: "Atomic Habits", author: "James Clear" }
];

let nextId = Math.max(0, ...books.map((book) => book.id)) + 1;

// Basic welcome route.
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Book Management REST API",
    endpoints: {
      getAllBooks: "GET /books",
      addBook: "POST /books",
      updateBook: "PUT /books/:id",
      deleteBook: "DELETE /books/:id"
    }
  });
});

// GET: Return all books.
app.get("/books", (req, res) => {
  res.status(200).json({
    count: books.length,
    books
  });
});

// GET: Return one book by ID (an additional useful endpoint).
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Book ID must be a positive integer." });
  }

  const book = books.find((item) => item.id === id);
  if (!book) {
    return res.status(404).json({ error: `Book with ID ${id} was not found.` });
  }

  return res.status(200).json({ book });
});

// POST: Add a new book.
app.post("/books", (req, res) => {
  const { title, author } = req.body || {};

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Title is required and must be a non-empty string." });
  }
  if (typeof author !== "string" || !author.trim()) {
    return res.status(400).json({ error: "Author is required and must be a non-empty string." });
  }

  const newBook = {
    id: nextId++,
    title: title.trim(),
    author: author.trim()
  };

  books.push(newBook);
  return res.status(201).json({
    message: "Book added successfully.",
    book: newBook
  });
});

// PUT: Update a book by ID. Title and/or author can be updated.
app.put("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Book ID must be a positive integer." });
  }

  const book = books.find((item) => item.id === id);
  if (!book) {
    return res.status(404).json({ error: `Book with ID ${id} was not found.` });
  }

  const { title, author } = req.body || {};
  if (title === undefined && author === undefined) {
    return res.status(400).json({ error: "Provide at least a title or author to update." });
  }
  if (title !== undefined && (typeof title !== "string" || !title.trim())) {
    return res.status(400).json({ error: "Title must be a non-empty string." });
  }
  if (author !== undefined && (typeof author !== "string" || !author.trim())) {
    return res.status(400).json({ error: "Author must be a non-empty string." });
  }

  if (title !== undefined) book.title = title.trim();
  if (author !== undefined) book.author = author.trim();

  return res.status(200).json({
    message: "Book updated successfully.",
    book
  });
});

// DELETE: Remove a book by ID.
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Book ID must be a positive integer." });
  }

  const bookIndex = books.findIndex((item) => item.id === id);
  if (bookIndex === -1) {
    return res.status(404).json({ error: `Book with ID ${id} was not found.` });
  }

  const [deletedBook] = books.splice(bookIndex, 1);
  return res.status(200).json({
    message: "Book deleted successfully.",
    book: deletedBook
  });
});

// Handle malformed JSON bodies.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON in request body." });
  }
  return next(err);
});

// Handle unknown routes.
app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

// Start the server only when this file is run directly.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Book Management API is running at http://localhost:${PORT}`);
    console.log("Try GET http://localhost:3000/books");
  });
}

module.exports = app;
