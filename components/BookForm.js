'use client';
import { useState } from 'react';
import { genres } from '@/data/genres';
export default function BookForm({ onAdd, onCancel }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('novel');
  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), author: author.trim() || '저자 미상', genre });
  }
  return <form className="book-form" onSubmit={handleSubmit}>
    <label>제목<input required value={title} onChange={e => setTitle(e.target.value)} /></label>
    <label>저자<input value={author} onChange={e => setAuthor(e.target.value)} /></label>
    <label>장르<select value={genre} onChange={e => setGenre(e.target.value)}>{genres.map(g => <option key={g.id} value={g.id}>{g.label}</option>)}</select></label>
    <div><button className="primary" disabled={!title.trim()}>추가</button> <button type="button" onClick={onCancel}>취소</button></div>
  </form>;
}
