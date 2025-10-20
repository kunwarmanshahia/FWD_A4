function AddFn({ openModal }) {
  return (
    <a
      className="add books"
      href="#"
      onClick={(e) => {
        e.preventDefault();
        openModal();
      }}
      aria-label="Add new book"
    >
      <span>New</span>
    </a>
  );
}
export default AddFn;
