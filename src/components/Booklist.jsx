import React, { useState } from 'react'
import BookCard from './BookCard'
import BookPopup from './BookPopup'
import books from '../data/books'

const Booklist = () => {
  const [selectedBook, setSelectedBook] = useState(null)

  return (
    <div className="book-container">
      <h1>Explore Our Books</h1>

      <div className="book-list">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onViewDetails={setSelectedBook}
          />
        ))}
      </div>

      {selectedBook && (
        <BookPopup
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </div>
  )
}

export default Booklist