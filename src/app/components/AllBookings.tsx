import { useState } from 'react';
import { Download, ChevronDown } from 'lucide-react';
import {
  TennisRacket,
  Basketball,
  Football,
  Badminton,
  Volleyball,
  TableTennis,
} from './SportIcons';

interface Booking {
  id: string;
  userName: string;
  sport: string;
  sportIcon: 'tennis' | 'basketball' | 'football' | 'badminton' | 'volleyball' | 'tabletennis';
  venue: string;
  date: string;
  time: string;
  status: 'confirmed' | 'completed' | 'cancelled';
}

export default function AllBookings() {
  const [sportFilter, setSportFilter] = useState('all');
  const [venueFilter, setVenueFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  const bookings: Booking[] = [
    {
      id: '1',
      userName: 'Ahmed Hassan',
      sport: 'Tennis',
      sportIcon: 'tennis',
      venue: 'Dubai Sports City',
      date: 'May 8, 2026',
      time: '6:00 PM',
      status: 'confirmed',
    },
    {
      id: '2',
      userName: 'Sarah Mohammed',
      sport: 'Basketball',
      sportIcon: 'basketball',
      venue: 'JBR Sports Arena',
      date: 'May 9, 2026',
      time: '4:00 PM',
      status: 'confirmed',
    },
    {
      id: '3',
      userName: 'Omar Ali',
      sport: 'Football',
      sportIcon: 'football',
      venue: 'Dubai Sports City',
      date: 'May 7, 2026',
      time: '7:00 PM',
      status: 'completed',
    },
    {
      id: '4',
      userName: 'Fatima Abdullah',
      sport: 'Badminton',
      sportIcon: 'badminton',
      venue: 'City Sports Complex',
      date: 'May 10, 2026',
      time: '5:30 PM',
      status: 'confirmed',
    },
    {
      id: '5',
      userName: 'Khalid Ibrahim',
      sport: 'Volleyball',
      sportIcon: 'volleyball',
      venue: 'Beach Sports Arena',
      date: 'May 6, 2026',
      time: '3:00 PM',
      status: 'completed',
    },
    {
      id: '6',
      userName: 'Layla Ahmed',
      sport: 'Table Tennis',
      sportIcon: 'tabletennis',
      venue: 'City Sports Complex',
      date: 'May 5, 2026',
      time: '2:00 PM',
      status: 'completed',
    },
  ];

  const sportIcons = {
    tennis: TennisRacket,
    basketball: Basketball,
    football: Football,
    badminton: Badminton,
    volleyball: Volleyball,
    tabletennis: TableTennis,
  };

  const handleExportCSV = () => {
    const csvContent = [
      ['User Name', 'Sport', 'Venue', 'Date', 'Time', 'Status'],
      ...bookings.map(b => [b.userName, b.sport, b.venue, b.date, b.time, b.status])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bookings-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-white font-bold" style={{ fontSize: '2rem' }}>
              Company Bookings
            </h2>
            <span className="px-3 py-1 rounded-lg" style={{
              background: 'rgba(59, 130, 246, 0.1)',
              color: '#3B82F6',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              fontSize: '0.75rem',
              fontWeight: '600',
              textTransform: 'uppercase',
            }}>
              View Only
            </span>
          </div>
          <p style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
            View all bookings from your company - no cancel or modify actions
          </p>
        </div>
      </div>

      {/* Filters and Export */}
      <div className="flex items-center gap-4 mb-6">
        {/* Sport Filter */}
        <div className="relative">
          <select
            value={sportFilter}
            onChange={(e) => setSportFilter(e.target.value)}
            className="appearance-none pl-4 pr-10 py-3 rounded-xl transition-all cursor-pointer"
            style={{
              background: '#0A0A0A',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: '#FFFFFF',
              fontSize: '0.875rem',
              fontWeight: '500',
              minWidth: '150px',
            }}
          >
            <option value="all">All Sports</option>
            <option value="tennis">Tennis</option>
            <option value="basketball">Basketball</option>
            <option value="football">Football</option>
            <option value="badminton">Badminton</option>
            <option value="volleyball">Volleyball</option>
          </select>
          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#B8B8B8' }} />
        </div>

        {/* Venue Filter */}
        <div className="relative">
          <select
            value={venueFilter}
            onChange={(e) => setVenueFilter(e.target.value)}
            className="appearance-none pl-4 pr-10 py-3 rounded-xl transition-all cursor-pointer"
            style={{
              background: '#0A0A0A',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: '#FFFFFF',
              fontSize: '0.875rem',
              fontWeight: '500',
              minWidth: '180px',
            }}
          >
            <option value="all">All Venues</option>
            <option value="dubai-sports-city">Dubai Sports City</option>
            <option value="jbr-sports-arena">JBR Sports Arena</option>
            <option value="city-sports-complex">City Sports Complex</option>
            <option value="beach-sports-arena">Beach Sports Arena</option>
          </select>
          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#B8B8B8' }} />
        </div>

        {/* Date Filter */}
        <div className="relative">
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="appearance-none pl-4 pr-10 py-3 rounded-xl transition-all cursor-pointer"
            style={{
              background: '#0A0A0A',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: '#FFFFFF',
              fontSize: '0.875rem',
              fontWeight: '500',
              minWidth: '150px',
            }}
          >
            <option value="all">All Dates</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#B8B8B8' }} />
        </div>

        <div className="flex-1" />

        {/* Export CSV Button */}
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-6 py-3 rounded-xl transition-all"
          style={{
            background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
            color: '#FFFFFF',
            fontSize: '0.875rem',
            fontWeight: '600',
            boxShadow: '0 4px 20px rgba(255, 107, 53, 0.25)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 6px 24px rgba(255, 107, 53, 0.4), 0 0 40px rgba(255, 107, 53, 0.2)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(255, 107, 53, 0.25)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <Download size={18} />
          Export CSV
        </button>
      </div>

      {/* Bookings Table */}
      <div className="relative" style={{
        background: '#0A0A0A',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.8)',
      }}>
        {/* Top gradient border */}
        <div className="absolute top-0 left-0 right-0 h-0.5" style={{
          background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
          opacity: 0.8,
        }} />

        {/* Table Header */}
        <div className="grid grid-cols-6 gap-4 p-4 border-b" style={{
          borderColor: 'rgba(255, 255, 255, 0.08)',
          background: 'rgba(255, 255, 255, 0.02)',
        }}>
          <div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#B8B8B8', textTransform: 'uppercase' }}>
            User
          </div>
          <div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#B8B8B8', textTransform: 'uppercase' }}>
            Sport
          </div>
          <div className="col-span-2" style={{ fontSize: '0.75rem', fontWeight: '600', color: '#B8B8B8', textTransform: 'uppercase' }}>
            Venue
          </div>
          <div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#B8B8B8', textTransform: 'uppercase' }}>
            Date & Time
          </div>
          <div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#B8B8B8', textTransform: 'uppercase' }}>
            Status
          </div>
        </div>

        {/* Table Rows */}
        <div>
          {bookings.map((booking) => {
            const SportIcon = sportIcons[booking.sportIcon];
            return (
              <div
                key={booking.id}
                className="grid grid-cols-6 gap-4 p-4 border-b transition-all"
                style={{
                  borderColor: 'rgba(255, 255, 255, 0.06)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                {/* User */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{
                    background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
                  }}>
                    <span className="font-bold text-white" style={{ fontSize: '0.625rem' }}>
                      {booking.userName.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <span className="text-white" style={{ fontSize: '0.875rem', fontWeight: '500' }}>
                    {booking.userName}
                  </span>
                </div>

                {/* Sport */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{
                    background: 'rgba(255, 107, 53, 0.1)',
                    border: '1px solid rgba(255, 107, 53, 0.2)',
                  }}>
                    <SportIcon size={16} style={{ color: '#FF6B35' }} />
                  </div>
                  <span className="text-white" style={{ fontSize: '0.875rem' }}>
                    {booking.sport}
                  </span>
                </div>

                {/* Venue */}
                <div className="col-span-2 flex items-center">
                  <span style={{ fontSize: '0.875rem', color: '#B8B8B8' }}>
                    {booking.venue}
                  </span>
                </div>

                {/* Date & Time */}
                <div className="flex flex-col justify-center">
                  <span className="text-white" style={{ fontSize: '0.875rem', fontWeight: '500' }}>
                    {booking.date}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#7A7A7A' }}>
                    {booking.time}
                  </span>
                </div>

                {/* Status */}
                <div className="flex items-center">
                  <span className="px-3 py-1 rounded-lg" style={{
                    background: booking.status === 'confirmed'
                      ? 'rgba(59, 130, 246, 0.1)'
                      : booking.status === 'completed'
                      ? 'rgba(34, 197, 94, 0.1)'
                      : 'rgba(160, 160, 160, 0.1)',
                    color: booking.status === 'confirmed'
                      ? '#3B82F6'
                      : booking.status === 'completed'
                      ? '#22C55E'
                      : '#A0A0A0',
                    border: `1px solid ${booking.status === 'confirmed'
                      ? 'rgba(59, 130, 246, 0.2)'
                      : booking.status === 'completed'
                      ? 'rgba(34, 197, 94, 0.2)'
                      : 'rgba(160, 160, 160, 0.2)'}`,
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    textTransform: 'capitalize',
                  }}>
                    {booking.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
