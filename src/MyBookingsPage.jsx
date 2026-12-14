import {useCallback, useEffect, useState} from 'react';
import {formatDateVN, formatTimeRange} from './utils/format.js';

const CURRENT_USER = 'Nam';

/** My bookings screen allowing Nam to view booking status and cancel with confirmation. */
export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmingId, setConfirmingId] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/api/bookings?owner=${encodeURIComponent(CURRENT_USER)}`);
      if (!response.ok) throw new Error('Không tải được lịch của bạn');
      const data = await response.json();
      setBookings(data);
    } catch (err) {
      setError(err.message || 'Đã xảy ra lỗi khi tải dữ liệu');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const handleConfirmCancel = async (bookingId) => {
    setCancellingId(bookingId);
    setError('');
    try {
      const response = await fetch(`/api/bookings/${bookingId}/cancel`, {method: 'PATCH'});
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || 'Không thể hủy lịch');
        return;
      }
      setConfirmingId(null);
      await loadBookings();
    } catch {
      setError('Không thể kết nối máy chủ để hủy lịch');
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Lịch của tôi</h1>

      {error && <p className="feedback-error">{error}</p>}
      {loading && <p className="feedback-muted">Đang tải lịch đã đặt...</p>}

      {!loading && !error && bookings.length === 0 && (
        <p className="feedback-muted">Bạn chưa có lịch đặt phòng nào.</p>
      )}

      {!loading && bookings.length > 0 && (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            const isConfirming = confirmingId === booking.id;
            const isSubmitting = cancellingId === booking.id;

            return (
              <article key={booking.id} className="card">
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-meta">{booking.room_name}</p>
                <p className="card-meta">
                  {formatDateVN(booking.date)} · {formatTimeRange(booking.start_time, booking.end_time)}
                </p>
                <span className={`status-badge ${isCancelled ? 'status-cancelled' : 'status-booked'}`}>
                  {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                </span>

                {!isCancelled && (
                  <div className="card-action">
                    {!isConfirming ? (
                      <button
                        type="button"
                        className="btn-outline-danger"
                        onClick={() => setConfirmingId(booking.id)}
                      >
                        Hủy lịch
                      </button>
                    ) : (
                      <div className="confirm-box">
                        <p className="confirm-text">Bạn có chắc muốn hủy lịch này?</p>
                        <div className="confirm-actions">
                          <button
                            type="button"
                            className="btn-primary"
                            disabled={isSubmitting}
                            onClick={() => handleConfirmCancel(booking.id)}
                          >
                            {isSubmitting ? 'Đang hủy...' : 'Xác nhận hủy'}
                          </button>
                          <button
                            type="button"
                            className="btn-secondary"
                            disabled={isSubmitting}
                            onClick={() => setConfirmingId(null)}
                          >
                            Giữ lại
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
