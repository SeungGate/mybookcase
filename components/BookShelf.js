'use client';
import { useEffect, useState } from 'react';
import { genres } from '@/data/genres';
import GenreSection from './GenreSection';
import BookForm from './BookForm';

const storageKey = 'example-book-shelf-v1';
export default function BookShelf({ initialBooks }) {
  const [books, setBooks] = useState(initialBooks);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('all');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    let active = true;
    // 브라우저 저장소를 읽은 뒤 클라이언트 상태를 복원합니다.
    queueMicrotask(() => {
      if (!active) return;
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (!Array.isArray(parsed) || !parsed.every(b => b && b.id != null && typeof b.title === 'string' && typeof b.author === 'string' && genres.some(g => g.id === b.genre) && Number.isInteger(b.rating) && b.rating >= 0 && b.rating <= 5)) throw new Error('invalid data');
          setBooks(parsed);
        }
        setLoaded(true);
      } catch { setError('저장된 데이터를 읽을 수 없습니다. 저장소를 확인하세요.'); }
    });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(storageKey, JSON.stringify(books)); }
    catch { queueMicrotask(() => setError('브라우저에 저장하지 못했습니다.')); }
  }, [books, loaded]);

  function toggleRead(id) {
    setBooks(old => old.map(b => b.id === id ? { ...b, isRead: !b.isRead } : b));
  }
  function changeRating(id, rating) {
    setBooks(old => old.map(b => b.id === id ? { ...b, rating } : b));
  }
  function deleteBook(id) {
    if (window.confirm('이 책을 삭제할까요?')) setBooks(old => old.filter(b => b.id !== id));
  }
  function addBook(fields) {
    const id = crypto.randomUUID();
    setBooks(old => [{ ...fields, id, rating: 0, isRead: false, custom: true }, ...old]);
    setShowForm(false); setQuery(''); setGenre('all');
  }
  const readCount = books.filter(b => b.isRead).length;
  const percent = books.length ? Math.round(readCount / books.length * 100) : 0;
  const filtered = books.filter(b => (genre === 'all' || b.genre === genre) && b.title.toLowerCase().includes(query.trim().toLowerCase()));
  const topBooks = books.filter(b => b.rating === 5);
  return <>
    <div className="stats">
      <div className="stat">전체 <b>{books.length}</b>권</div>
      <div className="stat">다 읽은 책 <b>{readCount}</b>권</div>
      <div className="stat">독서 진행률 <b>{percent}</b>%</div>
    </div>
    <div className="bar" role="progressbar" aria-label="독서 진행률" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><div style={{width: percent + '%'}} /></div>
    {topBooks.length > 0 && <p className="notice">⭐ 별점 5점 추천: {topBooks.map(b => b.title).join(', ')}</p>}
    <div className="toolbar">
      <input aria-label="책 제목 검색" placeholder="책 제목 검색" value={query} onChange={e => setQuery(e.target.value)} />
      <button className="primary" disabled={!loaded} onClick={() => setShowForm(v => !v)}>{showForm ? '닫기' : '+ 책 추가'}</button>
    </div>
    {showForm && <BookForm onAdd={addBook} onCancel={() => setShowForm(false)} />}
    {error && <p role="alert">{error}</p>}
    <div className="tabs" aria-label="장르 필터">
      {[{id:'all', label:'전체'}, ...genres].map(g => <button key={g.id} aria-pressed={genre === g.id} onClick={() => setGenre(g.id)}>{g.label}</button>)}
    </div>
    <p className="result" aria-live="polite">검색 결과 {filtered.length}권</p>
    {filtered.length === 0 ? <p className="empty">조건에 맞는 책이 없습니다.</p> :
      genres.filter(g => genre === 'all' || genre === g.id).map(g => {
        const group = filtered.filter(b => b.genre === g.id);
        return group.length > 0 && <GenreSection key={g.id} label={g.icon + ' ' + g.label} books={group}
          onToggleRead={toggleRead} onChangeRating={changeRating} onDelete={deleteBook} />;
      })}
  </>;
}
