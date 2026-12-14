import {useEffect, useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsPage from './RoomsPage.jsx';
import MyBookingsPage from './MyBookingsPage.jsx';

const TABS = [
  {id: 'book', label: 'Đặt phòng', hash: '#dat-phong'},
  {id: 'rooms', label: 'Phòng họp', hash: '#phong-hop'},
  {id: 'my-bookings', label: 'Lịch của tôi', hash: '#lich-cua-toi'},
];

function getInitialTab() {
  const matched = TABS.find((tab) => tab.hash === window.location.hash);
  return matched ? matched.id : 'book';
}

/** Root application shell with top navigation across three screens. */
export default function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [preselectedRoomId, setPreselectedRoomId] = useState(null);
  const [preselectionNonce, setPreselectionNonce] = useState(0);

  useEffect(() => {
    const onHashChange = () => setActiveTab(getInitialTab());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (tabId) => {
    setActiveTab(tabId);
    const target = TABS.find((tab) => tab.id === tabId);
    if (target && window.location.hash !== target.hash) {
      window.history.replaceState(null, '', target.hash);
    }
  };

  const handleBookRoom = (roomId) => {
    setPreselectedRoomId(roomId);
    setPreselectionNonce((value) => value + 1);
    navigateTo('book');
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="header-inner">
          <span className="brand-title">Đặt phòng họp</span>
          <nav className="top-nav" aria-label="Điều hướng chính">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                onClick={() => navigateTo(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="main-container">
        {activeTab === 'book' && (
          <BookingForm preselectedRoomId={preselectedRoomId} preselectionNonce={preselectionNonce} />
        )}
        {activeTab === 'rooms' && <RoomsPage onBookRoom={handleBookRoom} />}
        {activeTab === 'my-bookings' && <MyBookingsPage />}
      </main>
    </div>
  );
}
