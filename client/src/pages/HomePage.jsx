import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../api';
import { useReadingList } from '../context/ReadingListContext';
export default function HomePage() {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const { readingList, toggleBook } = useReadingList();
  useEffect(() => {
    apiFetch('/genres').then(setGenres).catch(console.error);
  }, []);
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (genreId) params.append('genreId', genreId);
    apiFetch('/books?' + params.toString()).then(setBooks).catch(console.error);
  }, [search, genreId]);
  return (
    <div>
      <h2>Book Catalog</h2>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
        <input placeholder='Search by title or author...' value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={genreId} onChange={(e) => setGenreId(e.target.value)} style={{ maxWidth: '220px' }}>
          <option value=''>All Genres</option>
          {genres.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
      </div>
      <div className='grid'>
        {books.map((book) => {
          const saved = readingList.some((b) => b.id === book.id);
          const avg = book.reviews?.length ? (book.reviews.reduce((s, r) => s + r.rating, 0) / book.reviews.length).toFixed(1) : 'No ratings';
          return (
            <div className='card' key={book.id}>
              <span className='badge'>{book.genre?.name}</span>
              <h3><Link to={'/books/' + book.id}>{book.title}</Link></h3>
              <p><strong>Author:</strong> {book.author}</p>
              <p><strong>Available:</strong> {book.availableCopies} / {book.totalCopies}</p>
              <p>Rating: {avg} ({book.reviews?.length || 0} reviews)</p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <Link to={'/books/' + book.id}><button>Details & Reviews</button></Link>
                <button className='secondary' onClick={() => toggleBook(book)}>{saved ? 'Saved' : '+ Reading List'}</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
