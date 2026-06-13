// main.js
import { setupBookLoader } from './books.js';

const fetchBtn = document.getElementById('fetch-btn');
const booksContainer = document.getElementById('books-container');

// Initialize the book loader functionality
setupBookLoader(fetchBtn, booksContainer);