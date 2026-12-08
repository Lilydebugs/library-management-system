import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';
export default function LoginPage() {
  const [email, setEmail] = useState('admin@library.com');
  const [password, setPassword] = useState('password123');
  const [err, setErr] = useState('');
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      localStorage.setItem('token', res.access_token);
      localStorage.setItem('user', JSON.stringify(res.user));
      navigate('/');
    } catch (e) { setErr(e.message); }
  };
  return (
    <div className='card' style={{ maxWidth: '400px', margin: '40px auto' }}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <label>Email</label><input value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label>Password</label><input type='password' value={password} onChange={(e) => setPassword(e.target.value)} required />
        {err && <p className='error'>{err}</p>}
        <button type='submit'>Sign In</button>
      </form>
    </div>
  );
}
