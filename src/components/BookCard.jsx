import React from 'react'

const BookCard = ({ book, onViewDetails }) => {
  return (
    <div className="book-card">
      <img src={book.coverImage} alt={book.title} />

      <div className="book-content">
        <span>{book.category}</span>

        <h2>{book.title}</h2>
        <p>By {book.author}</p>

        <div className="book-info">
          <span>⭐ {book.rating}</span>
          <h3>₹{book.price}</h3>
        </div>

        <button onClick={() => onViewDetails(book)}>
          View Details
        </button>
      </div>
    </div>
  )
}

export default BookCard