import React from 'react'

const BookPopup = ({ book, onClose }) => {
  return (
    <div className="popup-overlay">
      <div className="book-popup">

        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <img src={book.coverImage} alt={book.title} />

        <div className="popup-content">
          <h1>{book.title}</h1>
          <h3>By {book.author}</h3>

          <p>{book.description}</p>

          <p><b>Category:</b> {book.category}</p>
          <p><b>Rating:</b> ⭐ {book.rating}</p>
          <p><b>Published Year:</b> {book.publishedYear}</p>
          <p><b>Language:</b> {book.language}</p>
          <p><b>Pages:</b> {book.pages}</p>
          <p><b>Publisher:</b> {book.publisher}</p>

          <h2>₹{book.price}</h2>

          <button onClick={onClose}>Close</button>
        </div>

      </div>
    </div>
  )
}

export default BookPopup