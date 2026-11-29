import express from 'express';
import {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from '../controllers/bookController.js';

const router = express.Router();

// GET /api/books - Get all books
router.get('/', getBooks);

// GET /api/books/:id - Get single book by ID
router.get('/:id', getBookById);

// POST /api/books - Create a new book
router.post('/', createBook);

// PUT /api/books/:id - Update a book by ID
router.put('/:id', updateBook);

// DELETE /api/books/:id - Delete a book by ID
router.delete('/:id', deleteBook);

export default router;