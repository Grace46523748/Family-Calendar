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

interface EventDetailProps {
  event: Event;
  isOwner: boolean;
  isCreator: boolean;
  onDelete: () => void;
  onClose: () => void;
}

const EventDetail: React.FC<EventDetailProps> = ({
  event,
  isOwner,
  isCreator,
  onDelete,
  onClose
}) => {
  const canDelete = isOwner || isCreator;

  const eventDate = new Date(event.date + 'T00:00:00');
  const dateStr = eventDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
        <div
          className="bg-gradient-to-r to-indigo-600 text-white p-6"
          style={{
            backgroundImage: `linear-gradient(135deg, ${event.color} 0%, #4f46e5 100%)`
          }}
        >
          <h2 className="text-2xl font-bold break-words">{event.title}</h2>
        </div>

        <div className="p-6 space-y-4">
          {/* Date */}
          <div>
            <p className="text-sm text-gray-600 font-bold">📅 Date</p>
            <p className="text-lg text-gray-800 mt-1">{dateStr}</p>
          </div>

          {/* Time */}
          {event.time && (
            <div>
              <p className="text-sm text-gray-600 font-bold">⏰ Time</p>
              <p className="text-lg text-gray-800 mt-1">{event.time}</p>
            </div>
          )}

          {/* Added by */}
          <div>
            <p className="text-sm text-gray-600 font-bold">👤 Added by</p>
            <div className="flex items-center gap-2 mt-1">
              <div
                className="w-5 h-5 rounded-full flex-shrink-0"
                style={{ backgroundColor: event.color }}
              />
              <p className="text-lg text-gray-800">{event.userName}</p>
            </div>
          </div>

          {/* Description */}
          {event.description && (
            <div>
              <p className="text-sm text-gray-600 font-bold">📝 Details</p>
              <p className="text-base text-gray-800 mt-1 whitespace-pre-wrap">{event.description}</p>
            </div>
          )}

          {/* Delete button */}
          <div className="pt-4 space-y-2">
            {canDelete ? (
              <>
                <p className="text-xs text-gray-500">
                  {isCreator && !isOwner ? '👑 You can delete any event as creator' : isOwner ? '✓ You added this, so you can delete it' : ''}
                </p>
                <button
                  onClick={onDelete}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition"
                >
                  🗑️ Delete Event
                </button>
              </>
            ) : (
              <p className="text-xs text-gray-500 text-center">
                ❌ Only {event.userName} or the calendar creator can delete this
              </p>
            )}
            <button
              onClick={onClose}
              className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold py-2 px-4 rounded-lg transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
