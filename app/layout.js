import './globals.css';
import Header from '@/components/Header';
export const metadata = { title: '나의 책장', description: '나의 독서 기록과 도서 목록' };
export default function RootLayout({ children }) {
  return <html lang="ko"><body><Header />{children}</body></html>;
}
