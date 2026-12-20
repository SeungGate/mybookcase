import { notFound } from 'next/navigation';
import Link from 'next/link';
import books from '@/data/books';
import { genres } from '@/data/genres';
import StarRating from '@/components/StarRating';

export function generateStaticParams() { return books.map(b => ({ id: String(b.id) })); }
export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = books.find(b => String(b.id) === id);
  return { title: book ? book.title + ' | 나의 책장' : '책을 찾을 수 없습니다' };
}
export default async function BookDetail({ params }) {
  const { id } = await params;
  const book = books.find(b => String(b.id) === id);
  if (!book) notFound();
  const genre = genres.find(g => g.id === book.genre);
  return <main><Link href="/">← 책장으로 돌아가기</Link><article className="detail">
    <p>{genre?.icon} {genre?.label}</p><h1>{book.title}</h1><p className="author">{book.author}</p>
    <StarRating rating={book.rating} /><h2>도서 소개</h2>
    <p>{book.author} 저자의 {genre?.label} 도서 「{book.title}」입니다.</p>
    <p>초기 상태 · {book.isRead ? '다 읽음' : '읽는 중'}</p>
  </article></main>;
}
