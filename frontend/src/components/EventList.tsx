import React from 'react';

interface Event {
  id: string;
  title: string;
  date: string;
  time?: string;
  description?: string;
  userId: string;
  userName: string;
  color: string;
}

interface EventListProps {
  events: Event[];
}

const EventList: React.FC<EventListProps> = ({ events }) => {
  const upcomingEvents = events
    .filter(e => e.date >= new Date().toISOString().split('T')[0])
    .sort((a, b) => {
      const dateCompare = a.date.localeCompare(b.date);
      if (dateCompare !== 0) return dateCompare;
      return (a.time || '').localeCompare(b.time || '');
    })
    .slice(0, 6);

  if (upcomingEvents.length === 0) {
    return (
      <div className="text-center py-8 px-4">
        <p className="text-2xl mb-2">📭</p>
        <p className="text-gray-600 font-medium">No events yet</p>
        <p className="text-sm text-gray-500 mt-2">Click a day to add one!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
      {upcomingEvents.map(event => {
        const eventDate = new Date(event.date + 'T00:00:00');
        const dateStr = eventDate.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric'
        });

        return (
          <div
            key={event.id}
            className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 p-3 rounded hover:shadow-md transition cursor-pointer"
            style={{ borderLeftColor: event.color }}
          >
            <p className="font-bold text-gray-800 text-sm break-words">{event.title}</p>
            <p className="text-xs text-gray-600 mt-1">
              {event.time ? `${event.time} · ` : ''}{dateStr}
            </p>
            <p className="text-xs text-gray-500 mt-1">by {event.userName}</p>
          </div>
        );
      })}
    </div>
  );
};

export default EventList;
