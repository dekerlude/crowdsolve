# CrowdSolve - Phase 1

CrowdSolve is a modern, responsive frontend application for community and society management. It empowers residents to engage with their community, report issues, and stay updated with official announcements.

## Phase 1 MVP
Phase 1 focuses exclusively on the frontend application utilizing local state management (no backend or database required). The data persists locally within the browser's `sessionStorage`.

### Features
- **Dashboard**: Quick overview of recent activity, events, and issues.
- **Community Feed**: View, like, and comment on community posts in real-time.
- **Issue Tracking**: Report, filter, upvote, and comment on society issues.
- **Events**: Keep track of upcoming community events and RSVP.
- **Official Updates**: Essential announcements from society management.
- **Polls**: Participate in community decision-making.
- **Profile**: View activity metrics and resident details.

### Technologies
- React 18
- React Router DOM
- Vite
- Custom Material Design 3 (Material You) CSS System

## Installation & Setup

1. **Install Dependencies**
   Navigate to this project folder in your terminal and run:
   ```bash
   npm install
   ```

2. **Run Development Server**
   Start the local dev server:
   ```bash
   npm run dev
   ```

3. **View the Application**
   Open your browser and navigate to the URL provided by Vite (usually `http://localhost:5173`).

## Project Structure
```text
CrowdSolve_Final/
├── public/             # Static assets
├── src/                
│   ├── components/     # Reusable MD3 components (Buttons, Cards, Inputs, etc.)
│   ├── data/           # Mock data and local state initializers
│   ├── pages/          # React page components (Home, Issues, Events, etc.)
│   ├── App.jsx         # Main router and state manager
│   ├── main.jsx        # React entrypoint
│   └── index.css       # MD3 Design System tokens and global styles
├── index.html          # Vite HTML entrypoint
├── package.json        
└── vite.config.js      
```
