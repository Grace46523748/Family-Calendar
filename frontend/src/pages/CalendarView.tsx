import React, { useState, useEffect, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import EventModal from '../components/EventModal';
import EventList from '../components/EventList';
import EventDetail from '../components/EventDetail';
import ShareModal from '../components/ShareModal';

interface Calendar {
  id: string;
  name: string;
  createdBy: string;
}

interface Event {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:mm
  description?: string;
  userId: string;
  userName: string;
  color: string;
}

interface CalendarViewProps {
  calendar: Calendar;
  userId: string;
  onBack: () => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({
  calendar,
  userId,
  onBack
}) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [socket, setSocket] = useState<Socket | null>(null);
  const [userName, setUserName] = useState('Guest');
  const [muteStatus, setMuteStatus] = useState(false);
  const [userColor] = useState(() => {
    const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
    const stored = localStorage.getItem(`userColor-${userId}`);
    if (stored) return stored;
    const newColor = colors[Math.floor(Math.random() * colors.length)];
    localStorage.setItem(`userColor-${userId}`, newColor);
    return newColor;
  });

  const isCreator = userId === calendar.createdBy;

  // Initialize Socket.IO connection
  useEffect(() => {
    const newSocket = io(process.env.REACT_APP_API_URL || 'http://localhost:5000');
    newSocket.emit('join-calendar', calendar.id);
    setSocket(newSocket);

    // Listen for new events
    newSocket.on('event-added', (event: Event) => {
      setEvents(prev => [...prev, event]);
    });

    newSocket.on('event-updated', (event: Event) => {
      setEvents(prev => 
        prev.map(e => e.id === event.id ? event : e)
      );
    });

    newSocket.on('event-deleted', (eventId: string) => {
      setEvents(prev => prev.filter(e => e.id !== eventId));
      setSelectedEvent(null);
    });

    newSocket.on('participant-muted', (data) => {
      if (data.userId === userId) {
        setMuteStatus(data.isMuted);
      }
    });

    return () => {
      newSocket.disconnect();
    };
  }, [calendar.id, userId]);

  const handleAddEvent = useCallback((eventData: { title: string; date: string; time?: string; description?: string }) => {
    if (muteStatus && !isCreator) {
      alert('❌ You have been muted by the calendar creator.\n\nYou cannot add events right now.');
      return;
    }

    const newEvent: Event = {
      id: Math.random().toString(36).substr(2, 9),
      ...eventData,
      userId,
      userName,
      color: userColor
    };

    setEvents(prev => [...prev, newEvent]);
    if (socket) {
      socket.emit('event-added', { ...newEvent, calendarId: calendar.id });
    }
    setShowEventModal(false);
  }, [calendar.id, userId, userName, muteStatus, socket, isCreator, userColor]);

  const handleDeleteEvent = (event: Event) => {
    if (event.userId !== userId && !isCreator) {
      alert('❌ You can only delete events you added!');
      return;
    }

    if (window.confirm(`Delete "${event.title}"?`)) {
      setEvents(prev => prev.filter(e => e.id !== event.id));
      if (socket) {
        socket.emit('event-deleted', { eventId: event.id, calendarId: calendar.id });
      }
      setSelectedEvent(null);
    }
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    // Empty cells
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-2"></div>);
    }

    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayEvents = events.filter(e => e.date === dateStr);

      days.push(
        <button
          key={day}
          onClick={() => {
            setSelectedDate(dateStr);
            setShowEventModal(true);
          }}
          className="p-2 border border-gray-200 hover:bg-blue-50 min-h-24 text-left rounded cursor-pointer transition"
        >
          <div className="font-bold text-lg text-gray-800 mb-1">{day}</div>
          <div className="space-y-1">
            {dayEvents.map(e => (
              <button
                key={e.id}
                onClick={(ev) => {
                  ev.stopPropagation();
                  setSelectedEvent(e);
                }}
                className="text-xs w-full bg-blue-100 hover:bg-blue-200 text-blue-900 rounded px-1 py-0.5 truncate text-left transition font-medium"
                title={e.title}
              >
                {e.time && `${e.time} `}{e.title}
              </button>
            ))}
          </div>
        </button>
      );
    }

    return days;
  };

  const monthYear = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-6 mb-6">
          <div className="flex justify-between items-start md:items-center gap-4">
            <div className="flex-1">
              <button
                onClick={onBack}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium mb-2 block"
              >
                ← Back
              </button>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{calendar.name}</h1>
              <p className="text-gray-600 text-sm mt-1">
                {isCreator ? '👑 You\'re the creator' : '👤 You\'re a participant'}
              </p>
            </div>
            <div className="flex gap-2 flex-col sm:flex-row">
              <button
                onClick={() => setShowShareModal(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition text-sm md:text-base"
              >
                🔗 Share
              </button>
              {isCreator && (
                <button
                  onClick={() => {
                    alert('⚙️ Settings coming soon!\n\nYou can manage who adds events.');
                  }}
                  className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition text-sm md:text-base"
                >
                  ⚙️ Manage
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Month Navigation */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 md:p-6">
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                    className="hover:bg-white hover:bg-opacity-20 rounded px-3 py-2 transition font-bold"
                  >
                    ← Prev
                  </button>
                  <h2 className="text-xl md:text-2xl font-bold text-center">{monthYear}</h2>
                  <button
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                    className="hover:bg-white hover:bg-opacity-20 rounded px-3 py-2 transition font-bold"
                  >
                    Next →
                  </button>
                </div>
              </div>

              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-0 bg-gray-100 border-b border-gray-300">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="p-2 md:p-3 text-center font-bold text-gray-700 text-xs md:text-sm">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-0 bg-white">
                {renderCalendarDays()}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-4 md:p-6 sticky top-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">📝 Quick Add</h3>
              <button
                onClick={() => {
                  setSelectedDate(new Date().toISOString().split('T')[0]);
                  setShowEventModal(true);
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition mb-6 text-lg"
              >
                + Add Today
              </button>

              <h3 className="text-lg font-bold text-gray-800 mb-3">⬆️ Upcoming</h3>
              <EventList events={events} />
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showEventModal && selectedDate && (
        <EventModal
          date={selectedDate}
          userName={userName}
          setUserName={setUserName}
          onAddEvent={handleAddEvent}
          onClose={() => setShowEventModal(false)}
          userColor={userColor}
        />
      )}

      {selectedEvent && (
        <EventDetail
          event={selectedEvent}
          isOwner={selectedEvent.userId === userId}
          isCreator={isCreator}
          onDelete={() => handleDeleteEvent(selectedEvent)}
          onClose={() => setSelectedEvent(null)}
        />
      )}

      {showShareModal && (
        <ShareModal
          calendarId={calendar.id}
          onClose={() => setShowShareModal(false)}
        />
      )}
    </div>
  );
};

export default CalendarView;
