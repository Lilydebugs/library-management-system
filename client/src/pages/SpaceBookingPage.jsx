import { useEffect, useState } from 'react';
import { apiFetch } from '../api';
export default function SpaceBookingPage() {
  const [spaces, setSpaces] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [spaceId, setSpaceId] = useState('');
  const [date, setDate] = useState('2026-12-15');
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('12:00');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const load = () => {
    apiFetch('/spaces').then((s) => { setSpaces(s); if (s[0] && !spaceId) setSpaceId(s[0].id); });
    apiFetch('/bookings/my').then(setBookings);
  };
  useEffect(() => { load(); }, []);
  const submit = async (e) => {
    e.preventDefault(); setMsg(''); setErr('');
    try {
      await apiFetch('/bookings', { method: 'POST', body: JSON.stringify({ spaceId: Number(spaceId), date, startTime, endTime }) });
      setMsg('Space booked successfully!'); load();
    } catch (e) { setErr(e.message); }
  };
  return (
    <div>
      <h2>Book a Study Space</h2>
      <div className='card' style={{ maxWidth: '480px', marginBottom: '24px' }}>
        <form onSubmit={submit}>
          <label>Select Space</label>
          <select value={spaceId} onChange={(e) => setSpaceId(e.target.value)}>
            {spaces.map((s) => <option key={s.id} value={s.id}>{s.name} (Cap: {s.capacity})</option>)}
          </select>
          <label>Date</label><input type='date' value={date} onChange={(e) => setDate(e.target.value)} required />
          <label>Start Time</label><input type='time' value={startTime} onChange={(e) => setStartTime(e.target.value)} required />
          <label>End Time</label><input type='time' value={endTime} onChange={(e) => setEndTime(e.target.value)} required />
          {msg && <p className='success'>{msg}</p>}
          {err && <p className='error'>{err}</p>}
          <button type='submit'>Confirm Booking</button>
        </form>
      </div>
      <h3>My Bookings</h3>
      <div className='grid'>
        {bookings.map((b) => (
          <div className='card' key={b.id}>
            <strong>{b.space?.name}</strong>
            <p>{b.date} | {b.startTime} - {b.endTime}</p>
            <span className='badge'>{b.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
