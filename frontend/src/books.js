// books.js

export function setupBookLoader(buttonElement, containerElement) {
  const API_URL = 'http://localhost:8000/api/v1/books';

  async function loadBooks() {
    try {
      containerElement.innerHTML = '<p>Loading books...</p>';
      
      const response = await fetch(API_URL);
      const books = await response.json();
      
      containerElement.innerHTML = ''; 
      
      if (books.length === 0) {
        containerElement.innerHTML = '<p>No books found.</p>';
        return;
      }

      books.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.style.border = '1px solid #ccc';
        bookCard.style.padding = '10px';
        bookCard.style.marginBottom = '10px';
        bookCard.style.borderRadius = '5px';

        bookCard.innerHTML = `
          <h3>${book.title}</h3>
          <p><strong>Author:</strong> ${book.author}</p>
          <p><strong>Status:</strong> ${book.available ? '🟢 Available' : '🔴 Checked Out'}</p>
        `;
        
        containerElement.appendChild(bookCard);
      });

    } catch (error) {
      console.error("Error fetching books:", error);
      containerElement.innerHTML = '<p style="color: red;">Failed to load books. Is the backend running?</p>';
    }
  }

  // Attach the event listener to the button passed into the function
  buttonElement.addEventListener('click', loadBooks);
}