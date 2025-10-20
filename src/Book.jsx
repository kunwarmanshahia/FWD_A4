function Book({ book, onClick }) {
  return (
    <div
      className={`books ${book.selected ? "selected" : ""}`}
      onClick={onClick}
    >
      <img className="book-img" src={book.image} alt={book.title} />
      <h3 className="book-title">{book.title}</h3>
      <p className="price">{book.price}</p>

      {/* Only show Learn more if the book has a real URL */}
      {book.url && book.url !== "#" && (
        <a
          className="cta"
          href={book.url}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          Learn more
        </a>
      )}
    </div>
  );
}

export default Book;
