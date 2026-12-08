import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';
export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) });
      localStorage.setItem('token', res.access_token);
      localStorage.setItem('user', JSON.stringify(res.user));
      navigate('/');
    } catch (e) { setErr(e.message); }
  };
  return (
    <div className='card' style={{ maxWidth: '400px', margin: '40px auto' }}>
      <h2>Create Account</h2>
      <form onSubmit={submit}>
        <label>Full Name</label><input value={name} onChange={(e) => setName(e.target.value)} required />
        <label>Email</label><input value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label>Password</label><input type='password' value={password} onChange={(e) => setPassword(e.target.value)} required />
        {err && <p className='error'>{err}</p>}
        <button type='submit'>Register</button>
      </form>
    </div>
  );
}
