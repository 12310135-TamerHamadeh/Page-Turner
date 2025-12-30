import React from "react";
import "../Styles/BookCard.css";
import { useCart } from "../Context/CartContext";

const BookCard = ({ book }) => {
  const { addItem } = useCart();

  return (
    <div className="book-card">
      <img
        src={`http://localhost:5000/images/${book.image}`}
        alt={book.title}
        className="book-cover"
      />
      <h3 className="book-title">{book.title}</h3>
      <p className="book-author">by {book.author}</p>
      <p className="book-price">${book.price}</p>
      <p className="book-category">{book.category}</p>

      <button
        className="add-to-cart-btn"
        onClick={() => addItem(book)}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default BookCard;
