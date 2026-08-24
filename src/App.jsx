import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import BottomNav from './components/layout/BottomNav';

// Data
import { initialIssues } from './data/issues';
import { initialPosts } from './data/posts';
import { initialPolls } from './data/polls';
import { initialNotifications } from './data/notifications';
import { events as initialEvents } from './data/events';
import { announcements as initialAnnouncements } from './data/announcements';

// Pages
import Home from './pages/Home';
import Community from './pages/Community';
import Issues from './pages/Issues';
import ReportIssue from './pages/ReportIssue';
import Events from './pages/Events';
import Polls from './pages/Polls';
import Updates from './pages/Updates';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';

// Custom hook for sessionStorage
function useSessionStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.sessionStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default function App() {
  // Global-ish state for the session, persisted in sessionStorage
  const [issues, setIssues] = useSessionStorage('crowdsolve_issues', initialIssues);
  const [posts, setPosts] = useSessionStorage('crowdsolve_posts', initialPosts);
  const [polls, setPolls] = useSessionStorage('crowdsolve_polls', initialPolls);
  const [notifications, setNotifications] = useSessionStorage('crowdsolve_notifications', initialNotifications);
  const [events, setEvents] = useSessionStorage('crowdsolve_events', initialEvents);
  const [announcements, setAnnouncements] = useSessionStorage('crowdsolve_announcements', initialAnnouncements);

  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/community" 
              element={<Community posts={posts} setPosts={setPosts} />} 
            />
            <Route 
              path="/issues" 
              element={<Issues issues={issues} setIssues={setIssues} />} 
            />
            <Route 
              path="/report-issue" 
              element={<ReportIssue setIssues={setIssues} />} 
            />
            <Route 
              path="/events" 
              element={<Events events={events} setEvents={setEvents} />} 
            />
            <Route 
              path="/polls" 
              element={<Polls polls={polls} setPolls={setPolls} />} 
            />
            <Route 
              path="/updates" 
              element={<Updates announcements={announcements} setAnnouncements={setAnnouncements} />} 
            />
            <Route 
              path="/notifications" 
              element={<Notifications notifications={notifications} setNotifications={setNotifications} />} 
            />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
        
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
