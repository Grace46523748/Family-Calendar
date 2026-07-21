import React, { useState, useEffect } from 'react';

interface EventModalProps {
  date: string;
  userName: string;
  setUserName: (name: string) => void;
  onAddEvent: (event: { title: string; date: string; time?: string; description?: string }) => void;
  onClose: () => void;
  userColor: string;
}

const EventModal: React.FC<EventModalProps> = ({
  date,
  userName,
  setUserName,
  onAddEvent,
  onClose,
  userColor
}) => {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [description, setDescription] = useState('');
  const [showNameInput, setShowNameInput] = useState(false);
  const [tempName, setTempName] = useState(userName);

  useEffect(() => {
    const stored = localStorage.getItem('userName');
    if (!stored && userName) {
      localStorage.setItem('userName', userName);
    }
  }, [userName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAddEvent({
        title: title.trim(),
        date,
        time: time || undefined,
        description: description || undefined
      });
      setTitle('');
      setTime('');
      setDescription('');
    }
  };

  const handleSaveName = () => {
    if (tempName.trim()) {
      setUserName(tempName);
      localStorage.setItem('userName', tempName);
      setShowNameInput(false);
    }
  };

  const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-96 overflow-y-auto">
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
          <h2 className="text-2xl font-bold">➕ Add Event</h2>
          <p className="text-blue-100 mt-1 text-lg">{formattedDate}</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name field */}
          {!showNameInput ? (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-6 h-6 rounded-full flex-shrink-0"
                  style={{ backgroundColor: userColor }}
                />
                <p className="text-sm text-gray-700">
                  <span className="font-bold text-gray-900">{userName || 'Guest'}</span> is adding
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowNameInput(true);
                  setTempName(userName);
                }}
                className="text-xs text-blue-600 hover:text-blue-800 underline"
              >
                (Change name?)
              </button>
            </div>
          ) : (
            <div className="space-y-2 bg-blue-50 p-4 rounded-lg">
              <label className="block text-sm font-bold text-gray-700">Your Name:</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  placeholder="Enter your name"
                  className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={handleSaveName}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded-lg transition"
                >
                  ✓
                </button>
              </div>
            </div>
          )}

          {/* Event title */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              What's the event? *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Birthday Party, Picnic, etc."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
              autoFocus={!showNameInput}
            />
          </div>

          {/* Time */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              What time? (optional)
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Details? (optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add any extra info..."
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-base"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border-2 border-gray-300 hover:bg-gray-100 text-gray-700 font-bold py-3 px-4 rounded-lg transition text-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed text-lg"
              disabled={!title.trim()}
            >
              Add ✓
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventModal;
