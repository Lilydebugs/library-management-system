import { useEffect, useState } from 'react';
import { apiFetch } from '../api';
export default function MyBorrowsPage() {
  const [items, setItems] = useState([]);
  useEffect(() => { apiFetch('/borrow-requests/my').then(setItems).catch(console.error); }, []);
  return (
    <div>
      <h2>My Borrow Requests</h2>
      <div className='grid'>
        {items.map((r) => (
          <div className='card' key={r.id}>
            <h3>{r.book?.title}</h3>
            <p>Status: <span className='badge'>{r.status}</span></p>
            {r.dueDate && <p>Due: {new Date(r.dueDate).toLocaleDateString()}</p>}
            {r.fineAmount > 0 && <p className='error'>Overdue Fine: KES {r.fineAmount}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
