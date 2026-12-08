import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ReadingListPage from './pages/ReadingListPage';
import MyBorrowsPage from './pages/MyBorrowsPage';
import SpaceBookingPage from './pages/SpaceBookingPage';
import AdminPage from './pages/AdminPage';
export default function App() {
  return (
    <>
      <Navbar />
      <div className='container'>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/books/:id' element={<BookDetail />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/register' element={<RegisterPage />} />
          <Route path='/reading-list' element={<ReadingListPage />} />
          <Route path='/my-borrows' element={<MyBorrowsPage />} />
          <Route path='/spaces' element={<SpaceBookingPage />} />
          <Route path='/admin' element={<AdminPage />} />
        </Routes>
      </div>
    </>
  );
}
