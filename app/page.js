import books from '@/data/books';
import BookShelf from '@/components/BookShelf';
export default function Home() {
  return <main><h1>📚 나의 책장</h1>
    <p className="subtitle">읽은 책과 읽고 싶은 책을 기록하세요.</p>
    <BookShelf initialBooks={books} />
  </main>;
}
