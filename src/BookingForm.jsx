import {useEffect, useState} from 'react';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

/** Booking creation form for fixed user Nam. */
export default function BookingForm({preselectedRoomId, preselectionNonce}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(() => ({
    ...empty,
    roomId: preselectedRoomId ? String(preselectedRoomId) : empty.roomId,
  }));
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => response.json())
      .then(setRooms)
      .catch(() => {
        setIsError(true);
        setMessage('Không tải được danh sách phòng');
      });
  }, []);

  useEffect(() => {
    if (preselectedRoomId) {
      setForm((prev) => ({...prev, roomId: String(preselectedRoomId)}));
      setMessage('');
      setIsError(false);
    }
  }, [preselectedRoomId, preselectionNonce]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(form),
    });
    const result = await response.json();
    setIsError(!response.ok);
    setMessage(response.ok ? 'Đã đặt phòng' : result.error);
    if (response.ok) {
      setForm((prev) => ({...prev, title: ''}));
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Đặt phòng</h1>
      <form className="booking-form card" onSubmit={submit}>
        <label className="form-field">
          <span>Phòng</span>
          <select {...field('roomId')}>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
          </select>
        </label>
        <label className="form-field">
          <span>Nội dung</span>
          <input placeholder="Nhập nội dung cuộc họp" {...field('title')} />
        </label>
        <div className="form-row">
          <label className="form-field">
            <span>Ngày</span>
            <input type="date" {...field('date')} />
          </label>
          <label className="form-field">
            <span>Từ</span>
            <input type="time" {...field('startTime')} />
          </label>
          <label className="form-field">
            <span>Đến</span>
            <input type="time" {...field('endTime')} />
          </label>
        </div>
        <button className="btn-primary">Đặt phòng</button>
        {message && <p className={isError ? 'feedback-error' : 'feedback-success'}>{message}</p>}
      </form>
    </section>
  );
}
