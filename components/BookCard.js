import Link from 'next/link';
import StarRating from './StarRating';
export default function BookCard({ id, title, author, rating = 0, isRead = false, isBest = false, custom = false, onToggleRead, onChangeRating, onDelete }) {
  return <article className="book-card">
    <h3>{custom ? title : <Link href={'/books/' + id}>{title}</Link>}
      {isBest && <span className="best">BEST</span>}{custom && <span className="best">내가 추가</span>}</h3>
    <p className="author">{author}</p>
    <StarRating rating={rating} onChange={n => onChangeRating(id, n)} />
    <div className="card-actions"><button onClick={() => onToggleRead(id)}>{isRead ? '✅ 다 읽음' : '📖 읽는 중'}</button>
    <button onClick={() => onDelete(id)} aria-label={title + ' 삭제'}>삭제</button></div>
  </article>;
}
