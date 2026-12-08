import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';
export default function ReadingListPage() {
  const { readingList, toggleBook } = useReadingList();
  return (
    <div>
      <h2>My Reading List</h2>
      {readingList.length === 0 ? <p>No books saved yet.</p> : (
        <div className='grid'>
          {readingList.map((book) => (
            <div className='card' key={book.id}>
              <h3><Link to={'/books/' + book.id}>{book.title}</Link></h3>
              <p>{book.author}</p>
              <button className='danger' onClick={() => toggleBook(book)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
