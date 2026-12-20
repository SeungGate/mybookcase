import BookCard from './BookCard';
export default function GenreSection({ label, books, onToggleRead, onChangeRating, onDelete }) {
  return <section><h2>{label} ({books.length})</h2><div className="book-grid">
    {books.map(book => <BookCard key={book.id} {...book} onToggleRead={onToggleRead} onChangeRating={onChangeRating} onDelete={onDelete} />)}
  </div></section>;
}
