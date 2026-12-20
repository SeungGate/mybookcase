import Link from 'next/link';
export default function Header() {
  return <header className="header"><div className="header-inner">
    <Link href="/">📚 나의 책장</Link>
    <nav><Link href="/">책장</Link><a href="/api/books">도서 API</a></nav>
  </div></header>;
}
