import { useEffect, useState } from 'react';
import { apiFetch } from '../api';
export default function AdminPage() {
  const [borrows, setBorrows] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [genres, setGenres] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [totalCopies, setTotalCopies] = useState(2);
  const [genreId, setGenreId] = useState('');
  const load = () => {
    apiFetch('/borrow-requests').then(setBorrows);
    apiFetch('/bookings').then(setBookings);
    apiFetch('/genres').then((g) => { setGenres(g); if (g[0] && !genreId) setGenreId(g[0].id); });
  };
  useEffect(() => { load(); }, []);
  const addBook = async (e) => {
    e.preventDefault();
    await apiFetch('/books', { method: 'POST', body: JSON.stringify({ title, author, isbn, totalCopies: Number(totalCopies), genreId: Number(genreId) }) });
    setTitle(''); setAuthor(''); setIsbn(''); alert('Book added!');
  };
  const approve = async (id) => { await apiFetch('/borrow-requests/' + id + '/approve', { method: 'PATCH' }); load(); };
  const returnBook = async (id) => { await apiFetch('/borrow-requests/' + id + '/return', { method: 'PATCH' }); load(); };
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className='card' style={{ maxWidth: '480px', marginBottom: '24px' }}>
        <h3>Add New Book</h3>
        <form onSubmit={addBook}>
          <input placeholder='Title' value={title} onChange={(e) => setTitle(e.target.value)} required />
          <input placeholder='Author' value={author} onChange={(e) => setAuthor(e.target.value)} required />
          <input placeholder='ISBN' value={isbn} onChange={(e) => setIsbn(e.target.value)} required />
          <input type='number' min='1' value={totalCopies} onChange={(e) => setTotalCopies(e.target.value)} required />
          <select value={genreId} onChange={(e) => setGenreId(e.target.value)}>
            {genres.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
          <button type='submit'>Create Book</button>
        </form>
      </div>
      <h3>Manage Borrow Requests</h3>
      <div className='grid' style={{ marginBottom: '24px' }}>
        {borrows.map((r) => (
          <div className='card' key={r.id}>
            <strong>{r.book?.title}</strong>
            <p>Patron: {r.user?.name}</p>
            <p>Status: <span className='badge'>{r.status}</span></p>
            {r.status === 'REQUESTED' && <button onClick={() => approve(r.id)}>Approve</button>}
            {r.status === 'APPROVED' && <button className='secondary' onClick={() => returnBook(r.id)}>Mark Returned</button>}
          </div>
        ))}
      </div>
      <h3>All Space Bookings</h3>
      <div className='grid'>
        {bookings.map((b) => (
          <div className='card' key={b.id}>
            <strong>{b.space?.name}</strong>
            <p>By: {b.user?.name}</p>
            <p>{b.date} | {b.startTime} - {b.endTime}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
