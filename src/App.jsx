import { useState } from "react";
import "./index.css";
import AddFn from "./AddFn.jsx";
import Book from "./Book.jsx";
// import initialBooks from "./data/books.json"; // not used for this phase

function App() {
  // Start empty to match your prof’s demo (only the New card shows at first)
  const [books, setBooks] = useState([]); // or use initialBooks.map(b => ({...b, selected:false}))
  const [isModalOpen, setIsModalOpen] = useState(false);

  const year = new Date().getFullYear();

  // Enforce single-selection (click toggles; only one can be selected)
  const handleToggleSelect = (id) => {
    setBooks((prev) => {
      const item = prev.find((b) => b.isbn13 === id);
      if (!item) return prev;
      const wasSelected = !!item.selected;

      if (wasSelected) return prev.map((b) => ({ ...b, selected: false }));
      return prev.map((b) => ({ ...b, selected: b.isbn13 === id }));
    });
  };

  // Global Delete (removes selected book, if any)
  const handleDeleteSelected = () => {
    setBooks((prev) => prev.filter((b) => !b.selected));
  };

  // Global Update (no-op for now)
  const handleUpdateSelected = () => {
    // intentionally empty
  };

  // Submit from modal: add new book to state
  const handleSubmitNewBook = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    const title = (fd.get("title") || "").toString().trim();
    const author = (fd.get("author") || "").toString().trim();
    const publisher = (fd.get("publisher") || "").toString().trim();
    const year = (fd.get("year") || "").toString().trim();
    const language = (fd.get("language") || "").toString().trim();
    const pages = (fd.get("pages") || "").toString().trim();
    const coverUrl = (fd.get("coverUrl") || "").toString().trim();

    if (!title || !author || !coverUrl) return;

    const newBook = {
      isbn13: String(Date.now()), // simple unique id
      title,
      author,
      image: coverUrl,   // use this in the card
      url: "#",          // placeholder link
      price: "",         // keep compatibility with existing UI
      publisher,
      year,
      language,
      pages,
      selected: false,
    };

    setBooks((prev) => [newBook, ...prev]);
    e.currentTarget.reset();
    setIsModalOpen(false);
  };

  return (
    <div className="page">
      <header className="header">
        <h1>The Book Keeper</h1>
      </header>

      <main className="grid">
  {/* --- Add (New) Card --- */}
  <div className="add-container">
    <AddFn openModal={() => setIsModalOpen(true)} />

    {/* Small stacked Edit/Delete buttons */}
    <div className="action-buttons">
      <button
        className="edit-btn"
        onClick={handleUpdateSelected}
        aria-label="Edit selected book (no-op)"
      >
        Edit
      </button>
      <button
        className="delete-btn"
        onClick={handleDeleteSelected}
        aria-label="Delete selected book"
      >
        Delete
      </button>
    </div>
  </div>

  {/* --- Books (cards) --- */}
  {books.map((b) => (
    <Book
      key={b.isbn13}
      book={b}
      onClick={() => handleToggleSelect(b.isbn13)}
    />
  ))}
  </main>


      <footer className="footer">© Kunwar S. Manshahia {year}</footer>

      {/* Add Book modal */}
{isModalOpen && (
  <div
    className="modal-backdrop"
    onClick={() => setIsModalOpen(false)}
    aria-hidden="true"
  >
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-book-title"
      onClick={(e) => e.stopPropagation()}
      tabIndex={-1}
    >
      <h2 id="add-book-title">Add Book</h2>
      <form onSubmit={handleSubmitNewBook}>
        <label htmlFor="title"><strong>Title</strong></label>
        <input id="title" name="title" placeholder="book title..." required />

        <label htmlFor="author"><strong>Author</strong></label>
        <input id="author" name="author" placeholder="Author" required />

        <label htmlFor="publisher"><strong>Publisher</strong></label>
        <input id="publisher" name="publisher" placeholder="Publisher" />

        <label htmlFor="year"><strong>Publication Year</strong></label>
        <input
          id="year"
          name="year"
          type="number"
          inputMode="numeric"
          placeholder=""
          min="0"
          step="1"
          onInvalid={(e) => e.target.setCustomValidity("Please enter a number")}
          onInput={(e) => e.target.setCustomValidity("")}
        />

        <label htmlFor="language"><strong>Language</strong></label>
        <input id="language" name="language" placeholder="Language" />

        <label htmlFor="pages"><strong>Pages</strong></label>
        <input
          id="pages"
          name="pages"
          type="number"
          inputMode="numeric"
          placeholder=""
          min="1"
          step="1"
          onInvalid={(e) => e.target.setCustomValidity("Please enter a number")}
          onInput={(e) => e.target.setCustomValidity("")}
        />

        <label htmlFor="coverUrl"><strong>URL (book cover)</strong></label>
        <input
          id="coverUrl"
          name="coverUrl"
          placeholder=""
          required
        />

        <button type="submit">SAVE</button>
      </form>
    </div>
  </div>
)}
    </div>
  );
}

export default App;
