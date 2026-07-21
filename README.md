# Family Calendar

A super simple, kid-friendly shared calendar app for families and friends.

## Features

✨ **Dead Simple Interface** - Big buttons, clear actions, no confusion
- **One-Click Event Adding** - Click any day, add event, done
- **Shared Calendar** - Everyone can see and add events instantly
- **Kid-Safe Controls** - Only you (creator) or event author can delete
- **Real-time Updates** - All changes appear instantly for everyone
- **No Login Required** - Share a link, anyone can join
- **Color-coded Events** - See who added what at a glance
- **Creator Can Mute** - Block specific people from adding events

## Tech Stack

- **Frontend:** React + TypeScript + Tailwind CSS (simple, colorful UI)
- **Backend:** Node.js + Express + TypeScript
- **Database:** PostgreSQL + Prisma ORM
- **Real-time:** Socket.IO
- **Hosting:** Vercel (frontend) + Render (backend)

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+

### Setup

1. **Clone the repo**
   ```bash
   git clone https://github.com/Grace46523748/family-calendar.git
   cd family-calendar
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   npm run db:migrate
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   npm start
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

## How Kids Use It

1. **Creating a Calendar**
   - Click "Create New Calendar"
   - Enter a fun name ("Summer Fun", "Birthday Planning", etc.)
   - Done! They're the creator

2. **Adding Events**
   - Click any day on the calendar
   - Type event name
   - Click "Add Event"
   - It appears instantly for everyone!

3. **Deleting Events**
   - Only YOU can delete events you added
   - The calendar creator can delete ANY event
   - Click the event, then click "Delete" if allowed

4. **Sharing**
   - Click "Share" button
   - Copy the ID
   - Send to friends/family
   - They paste it and join!

## Project Structure

```
family-calendar/
├── backend/
│   ├── src/
│   │   ├── routes/     # API endpoints
│   │   ├── services/   # Business logic
│   │   └── index.ts    # Main server
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/      # Landing, Calendar pages
│   │   ├── components/ # EventModal, EventList, etc.
│   │   └── App.tsx
│   └── package.json
└── README.md
```

## API Endpoints

- `POST /api/calendars` - Create calendar
- `GET /api/calendars/:id` - Get calendar
- `POST /api/calendars/:id/events` - Add event
- `GET /api/calendars/:id/events` - Get all events
- `DELETE /api/events/:id` - Delete event (if you own it or created calendar)
- `PATCH /api/participants/:id/mute` - Mute participant (calendar creator only)

## Permissions

**Calendar Creator can:**
- Delete any event
- Mute/unmute participants
- See who added each event

**Participants can:**
- Add events
- Delete their own events only
- See all events

## Contributing

Contributions welcome! Please open an issue or submit a PR.

## License

MIT
