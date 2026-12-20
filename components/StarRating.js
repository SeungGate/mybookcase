export default function StarRating({ rating = 0, onChange }) {
  return <div className="stars" aria-label={'별점 ' + rating + '점'}>
    {[1,2,3,4,5].map(n => onChange ?
      <button type="button" key={n} aria-label={n + '점으로 변경'} aria-pressed={n === rating} onClick={() => onChange(n)}>{n <= rating ? '★' : '☆'}</button> :
      <span key={n}>{n <= rating ? '★' : '☆'}</span>)}
  </div>;
}
