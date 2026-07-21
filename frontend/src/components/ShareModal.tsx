import React, { useState } from 'react';

interface ShareModalProps {
  calendarId: string;
  onClose: () => void;
}

const ShareModal: React.FC<ShareModalProps> = ({ calendarId, onClose }) => {
  const [copied, setCopied] = useState(false);

  const shareLink = `${window.location.origin}?join=${calendarId}`;
  const shareUrl = `${window.location.origin}?join=${calendarId}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(calendarId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Family Calendar',
          text: 'Join my family calendar!',
          url: shareUrl
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
          <h2 className="text-2xl font-bold">🔗 Share Calendar</h2>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-gray-700 text-lg font-medium">
            Send this ID to friends & family:
          </p>

          <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
            <p className="text-xs text-gray-600 mb-2 font-bold">CALENDAR ID:</p>
            <code className="text-base font-mono font-bold text-blue-800 break-all block mb-3">
              {calendarId}
            </code>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleShare}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition text-lg"
            >
              {navigator.share ? '📤 Share' : '📋 Copy'}
            </button>
            <button
              onClick={handleCopy}
              className={`w-full font-bold py-2 px-4 rounded-lg transition text-lg ${
                copied
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
              }`}
            >
              {copied ? '✓ Copied!' : '📋 Copy ID'}
            </button>
          </div>

          <button
            onClick={onClose}
            className="w-full border-2 border-gray-300 hover:bg-gray-50 text-gray-700 font-bold py-2 px-4 rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
