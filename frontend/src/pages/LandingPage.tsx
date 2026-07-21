import React, { useState } from 'react';

interface LandingPageProps {
  onCreateCalendar: (name: string) => void;
  onJoinCalendar: (calendarId: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({
  onCreateCalendar,
  onJoinCalendar
}) => {
  const [mode, setMode] = useState<'menu' | 'create' | 'join'>('menu');
  const [calendarName, setCalendarName] = useState('');
  const [calendarId, setCalendarId] = useState('');

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (calendarName.trim()) {
      onCreateCalendar(calendarName);
    }
  };

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (calendarId.trim()) {
      onJoinCalendar(calendarId);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-6">
      <div className="w-full max-w-md">
        {mode === 'menu' && (
          <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
            <div className="mb-8 animate-bounce">
              <h1 className="text-6xl mb-3">📅</h1>
              <h1 className="text-4xl font-bold text-blue-600 mb-2">Family Calendar</h1>
              <p className="text-gray-600 text-xl">Keep everyone in sync!</p>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => setMode('create')}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-xl transition text-lg transform hover:scale-105 shadow-lg"
              >
                ✨ Create New Calendar
              </button>
              <button
                onClick={() => setMode('join')}
                className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold py-4 px-6 rounded-xl transition text-lg transform hover:scale-105 shadow-lg"
              >
                🔗 Join Existing Calendar
              </button>
            </div>

            <div className="mt-10 pt-8 border-t-2 border-gray-200">
              <p className="text-sm text-gray-600 space-y-3">
                <span className="block">
                  <span className="font-bold text-lg">⚡</span> Add events in one tap
                </span>
                <span className="block">
                  <span className="font-bold text-lg">🔄</span> Updates appear instantly
                </span>
                <span className="block">
                  <span className="font-bold text-lg">👑</span> Creator controls access
                </span>
              </p>
            </div>
          </div>
        )}

        {mode === 'create' && (
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <button
              onClick={() => setMode('menu')}
              className="text-gray-500 hover:text-gray-700 mb-4 text-base font-medium"
            >
              ← Back
            </button>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">📝 New Calendar</h2>
            <form onSubmit={handleCreateSubmit} className="space-y-6">
              <div>
                <label className="block text-lg font-bold text-gray-700 mb-2">
                  Calendar Name
                </label>
                <input
                  type="text"
                  value={calendarName}
                  onChange={(e) => setCalendarName(e.target.value)}
                  placeholder="e.g., Summer Vacation"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition text-lg"
              >
                Create Calendar ✓
              </button>
            </form>
          </div>
        )}

        {mode === 'join' && (
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <button
              onClick={() => setMode('menu')}
              className="text-gray-500 hover:text-gray-700 mb-4 text-base font-medium"
            >
              ← Back
            </button>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">🔗 Join Calendar</h2>
            <form onSubmit={handleJoinSubmit} className="space-y-6">
              <div>
                <label className="block text-lg font-bold text-gray-700 mb-2">
                  Calendar ID
                </label>
                <input
                  type="text"
                  value={calendarId}
                  onChange={(e) => setCalendarId(e.target.value)}
                  placeholder="Paste the ID here"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg"
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl transition text-lg"
              >
                Join Calendar ✓
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default LandingPage;
