import {useEffect, useState} from 'react';
import {formatDateVN, formatTimeRange} from './utils/format.js';

const DEFAULT_DATE = '2026-12-14';

/** Meeting rooms availability screen showing rooms and booked slots for a chosen date. */
export default function RoomsPage({onBookRoom}) {
  const [selectedDate, setSelectedDate] = useState(DEFAULT_DATE);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    Promise.all([
      fetch('/api/rooms').then((res) => {
        if (!res.ok) throw new Error('Không tải được danh sách phòng');
        return res.json();
      }),
      fetch(`/api/bookings?date=${encodeURIComponent(selectedDate)}&status=booked`).then((res) => {
        if (!res.ok) throw new Error('Không tải được lịch đặt phòng');
        return res.json();
      }),
    ])
      .then(([roomsData, bookingsData]) => {
        if (!active) return;
        setRooms(roomsData);
        setBookings(bookingsData);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Đã xảy ra lỗi khi tải dữ liệu');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedDate]);

  const bookingsByRoom = bookings.reduce((acc, item) => {
    if (!acc[item.room_id]) acc[item.room_id] = [];
    acc[item.room_id].push(item);
    return acc;
  }, {});

  const handleDateClick = (event) => {
    try {
      event.currentTarget.showPicker?.();
    } catch {
      // Fallback to default input behavior when showPicker is unavailable.
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Phòng họp</h1>

      <label className="date-picker-pill">
        <span>Ngày: {formatDateVN(selectedDate)}</span>
        <input
          type="date"
          className="date-picker-input"
          aria-label="Ngày xem lịch"
          value={selectedDate}
          onClick={handleDateClick}
          onChange={(event) => {
            if (event.target.value) setSelectedDate(event.target.value);
          }}
        />
      </label>

      {error && <p className="feedback-error">{error}</p>}
      {loading && <p className="feedback-muted">Đang tải danh sách phòng...</p>}

      {!loading && !error && (
        <div className="card-grid">
          {rooms.map((room) => {
            const roomBookings = bookingsByRoom[room.id] || [];
            return (
              <article key={room.id} className="card">
                <h2 className="card-title">{room.name}</h2>
                <p className="card-meta">Sức chứa: {room.capacity} người</p>
                {roomBookings.length === 0 ? (
                  <p className="card-meta">Còn trống cả ngày</p>
                ) : (
                  <div className="slot-list">
                    {roomBookings.map((booking) => (
                      <p key={booking.id} className="card-meta">
                        {formatTimeRange(booking.start_time, booking.end_time)} đã đặt
                      </p>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  className="btn-primary card-action"
                  onClick={() => onBookRoom(room.id)}
                >
                  Đặt phòng này
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
