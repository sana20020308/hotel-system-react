import React, { useState, useEffect } from 'react';
import TopBar from '../src/components/TopBar.jsx';
import Login from './pages/login';
import Register from './pages/register';
import Booking from './pages/Booking';
import InHouse from './pages/InHouse';
import Archive from './pages/Archive';
import Cashier from './pages/Cashier';
import login from './css/login1.css';

// Navigation Tabs Component
const NavigationTabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'booking', label: 'Booking' },
    { id: 'inhouse', label: 'In House' },
    { id: 'archive', label: 'Archive' },
    { id: 'cashier', label: 'Cashier' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="flex space-x-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600 bg-blue-50'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

// Authentication Component
const AuthenticationPage = ({ onLogin, onRegister }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-800 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Hotel Management</h1>
          <p className="text-gray-600">Staff Portal</p>
        </div>

        <div className="mb-6">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                isLogin ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'
              }`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                !isLogin ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'
              }`}
              onClick={() => setIsLogin(false)}
            >
              Register
            </button>
          </div>
        </div>

        {isLogin ? (
          <Login onLogin={onLogin} />
        ) : (
          <Register onRegister={onRegister} />
        )}
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('booking');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookings, setBookings] = useState([]);

  // Sample booking data
  useEffect(() => {
    setBookings([
      {
        id: 1,
        bookingNumber: 'BK001',
        fullName: 'John Smith',
        location: 'New York, USA',
        roomNumber: '101',
        boardType: 'Full Board',
        checkInDate: '2024-08-26',
        checkOutDate: '2024-08-30',
        mobileNumber: '+1-555-0123',
        fullPrice: 1200
      },
      {
        id: 2,
        bookingNumber: 'BK002',
        fullName: 'Sarah Johnson',
        location: 'London, UK',
        roomNumber: '205',
        boardType: 'Half Board',
        checkInDate: '2024-08-27',
        checkOutDate: '2024-09-02',
        mobileNumber: '+44-7700-900123',
        fullPrice: 980
      }
    ]);
  }, []);

  const handleLogin = (userData) => {
    setCurrentUser(userData);
  };

  const handleRegister = (userData) => {
    setCurrentUser(userData);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('booking');
    setSearchQuery('');
  };

  const addNewBooking = (bookingData) => {
    const newBooking = {
      id: bookings.length + 1,
      bookingNumber: `BK${String(bookings.length + 1).padStart(3, '0')}`,
      ...bookingData
    };
    setBookings([...bookings, newBooking]);
  };

  if (!currentUser) {
    return <AuthenticationPage onLogin={handleLogin} onRegister={handleRegister} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onLogout={handleLogout}
      />
      
      <div className="container mx-auto px-4 py-6">
        <NavigationTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <div className="mt-6">
          {activeTab === 'booking' && (
            <Booking 
              bookings={bookings}
              onAddBooking={addNewBooking}
            />
          )}
          {activeTab === 'inhouse' && <InHouse />}
          {activeTab === 'archive' && <Archive />}
          {activeTab === 'cashier' && <Cashier />}
        </div>
      </div>
    </div>
  );
};

export default App;