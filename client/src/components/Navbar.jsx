import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';
export default function Navbar() {
  const navigate = useNavigate();
  const { readingList } = useReadingList();
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const logout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/login'); };
  return (
    <nav>
      <strong style={{ fontSize: '18px' }}>City Library</strong>
      <Link to='/'>Catalog</Link>
      <Link to='/reading-list'>Reading List ({readingList.length})</Link>
      {user && <Link to='/spaces'>Space Booking</Link>}
      {user && <Link to='/my-borrows'>My Borrows</Link>}
      {user?.role === 'ADMIN' && <Link to='/admin'>Admin Panel</Link>}
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '12px', alignItems: 'center' }}>
        {user ? (<><span>{user.name} ({user.role})</span><button className='secondary' onClick={logout}>Logout</button></>) : (<><Link to='/login'>Login</Link><Link to='/register'>Register</Link></>)}
      </div>
    </nav>
  );
}