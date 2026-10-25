import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import BottomNav from './components/layout/BottomNav';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { useAppStore } from './store/useAppStore';
import ErrorBoundary from './components/common/ErrorBoundary';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import Button from './components/common/Button';

const Home = lazy(() => import('./pages/Home'));
const Landing = lazy(() => import('./pages/Landing'));
const Community = lazy(() => import('./pages/Community'));
const Issues = lazy(() => import('./pages/Issues'));
const ReportIssue = lazy(() => import('./pages/ReportIssue'));
const Events = lazy(() => import('./pages/Events'));
const Polls = lazy(() => import('./pages/Polls'));
const Updates = lazy(() => import('./pages/Updates'));
const Notifications = lazy(() => import('./pages/Notifications'));
const Profile = lazy(() => import('./pages/Profile'));
const IssueDetail = lazy(() => import('./pages/IssueDetail'));
const EventDetail = lazy(() => import('./pages/EventDetail'));
const Login = lazy(() => import('./pages/Login'));
const AdminSignup = lazy(() => import('./pages/AdminSignup'));
const NotFound = lazy(() => import('./pages/NotFound'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

function Loading() {
  return <div className="loading-card" aria-label="Loading"><span /><span /><span /></div>;
}

function PrivatePage({ children, adminOnly = false }) {
  return <ProtectedRoute adminOnly={adminOnly}>{children}</ProtectedRoute>;
}

function AppContent() {
  const loadApp = useAppStore(state => state.loadApp);
  const apiError = useAppStore(state => state.error);
  const apiLoading = useAppStore(state => state.loading);
  const { user } = useAuth();
  const { pathname } = useLocation();
  const isAuthPage = pathname === '/login' || pathname === '/admin-signup';
  const isLandingPage = pathname === '/';
  const showNavigation = Boolean(user) && !isAuthPage && !isLandingPage;
  const userId = user?.id;

  useEffect(() => {
    if (userId) loadApp();
  }, [userId, loadApp]);

  return (
    <div className={isLandingPage ? 'app-container landing-shell' : showNavigation ? 'app-container' : 'app-container auth-page'}>
      {showNavigation && <Navbar />}
      <main className={isLandingPage ? 'landing-main' : showNavigation ? 'main-content' : 'auth-main'} id="main-content">
        <div className={isLandingPage ? 'landing-route-content' : showNavigation ? 'route-content' : 'auth-route-content'}>
          {showNavigation && apiError && <div className="api-notice" role="status">{apiError} <Button variant="outline" onClick={loadApp}>Retry</Button></div>}
          {showNavigation && apiLoading && <div className="loading-card" aria-label="Loading saved data"><span /><span /><span /></div>}
          <ErrorBoundary>
            <Suspense fallback={<Loading />}>
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/admin-signup" element={<AdminSignup />} />
                <Route path="/" element={<Landing />} />
                <Route path="/dashboard" element={<PrivatePage><Home /></PrivatePage>} />
                <Route path="/admin" element={<PrivatePage adminOnly><AdminDashboard /></PrivatePage>} />
                <Route path="/community" element={<PrivatePage><Community /></PrivatePage>} />
                <Route path="/issues" element={<PrivatePage><Issues /></PrivatePage>} />
                <Route path="/issues/:id" element={<PrivatePage><IssueDetail /></PrivatePage>} />
                <Route path="/report-issue" element={<PrivatePage><ReportIssue /></PrivatePage>} />
                <Route path="/events" element={<PrivatePage><Events /></PrivatePage>} />
                <Route path="/events/:id" element={<PrivatePage><EventDetail /></PrivatePage>} />
                <Route path="/polls" element={<PrivatePage><Polls /></PrivatePage>} />
                <Route path="/updates" element={<PrivatePage><Updates /></PrivatePage>} />
                <Route path="/notifications" element={<PrivatePage><Notifications /></PrivatePage>} />
                <Route path="/profile" element={<PrivatePage><Profile /></PrivatePage>} />
                <Route path="*" element={<PrivatePage><NotFound /></PrivatePage>} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </div>
      </main>
      {showNavigation && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <ToastProvider>
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </ToastProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
