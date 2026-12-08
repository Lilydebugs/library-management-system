import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiFetch } from '../api';
export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const load = () => apiFetch('/books/' + id).then(setBook).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, [id]);
  const handleBorrow = async () => {
    setMsg(''); setErr('');
    try {
      await apiFetch('/borrow-requests', { method: 'POST', body: JSON.stringify({ bookId: Number(id) }) });
      setMsg('Borrow request submitted!');
    } catch (e) { setErr(e.message); }
  };
  const handleReview = async (e) => {
    e.preventDefault(); setMsg(''); setErr('');
    try {
      await apiFetch('/books/' + id + '/reviews', { method: 'POST', body: JSON.stringify({ rating: Number(rating), comment }) });
      setComment(''); setMsg('Review posted!'); load();
    } catch (e) { setErr(e.message); }
  };
  if (!book) return <p>Loading...</p>;
  const avg = book.reviews?.length ? (book.reviews.reduce((s, r) => s + r.rating, 0) / book.reviews.length).toFixed(1) : 'No ratings yet';
  return (
    <div className='card'>
      <span className='badge'>{book.genre?.name}</span>
      <h2>{book.title}</h2>
      <p><strong>Author:</strong> {book.author} | <strong>ISBN:</strong> {book.isbn}</p>
      <p>{book.description}</p>
      <p><strong>Available Copies:</strong> {book.availableCopies} / {book.totalCopies}</p>
      {user && book.availableCopies > 0 && <button onClick={handleBorrow}>Request to Borrow</button>}
      {msg && <p className='success'>{msg}</p>}
      {err && <p className='error'>{err}</p>}
      <hr style={{ margin: '24px 0' }} />
      <h3>Reviews & Star Ratings (Average: {avg})</h3>
      {user && (
        <form onSubmit={handleReview} style={{ maxWidth: '450px', marginBottom: '20px' }}>
          <label>Rating (1-5 Stars)</label>
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Stars</option>)}
          </select>
          <textarea required placeholder='Write your review...' value={comment} onChange={(e) => setComment(e.target.value)} />
          <button type='submit'>Submit Review</button>
        </form>
      )}
      {book.reviews?.map((r) => (
        <div key={r.id} style={{ borderTop: '1px solid #e2e8f0', padding: '10px 0' }}>
          <strong>{r.user?.name}</strong> - {r.rating} / 5 Stars
          <p style={{ margin: '4px 0' }}>{r.comment}</p>
        </div>
      ))}
    </div>
  );
}
