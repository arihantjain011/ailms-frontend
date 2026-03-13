import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './components/ui/Toast';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import LearningPage from './pages/LearningPage';
import ProfilePage from './pages/ProfilePage';
import MyCoursesPage from './pages/MyCoursesPage';
import WishlistPage from './pages/WishlistPage';
import CertificatesPage from './pages/CertificatesPage';
import SettingsPage from './pages/SettingsPage';
import MentorsPage from './pages/MentorsPage';
import PricingPage from './pages/PricingPage';
import EnterprisePage from './pages/EnterprisePage';
import DiscussionsPage from './pages/DiscussionsPage';
import ProtectedRoute from './components/ProtectedRoute';

const pageVariants = {
  initial: {
    opacity: 0,
    y: 10,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.2,
    },
  },
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <LandingPage />
          </motion.div>
        } />
        <Route path="/login" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <LoginPage />
          </motion.div>
        } />
        <Route path="/signup" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <SignupPage />
          </motion.div>
        } />
        <Route path="/forgot-password" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <ForgotPasswordPage />
          </motion.div>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <DashboardPage />
            </motion.div>
          </ProtectedRoute>
        } />
        <Route path="/courses" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <CoursesPage />
          </motion.div>
        } />
        <Route path="/course/:id" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <CourseDetailPage />
          </motion.div>
        } />
        <Route path="/learning/:id" element={
          <ProtectedRoute>
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <LearningPage />
            </motion.div>
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <ProfilePage />
            </motion.div>
          </ProtectedRoute>
        } />
        <Route path="/my-courses" element={
          <ProtectedRoute>
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <MyCoursesPage />
            </motion.div>
          </ProtectedRoute>
        } />
        <Route path="/wishlist" element={
          <ProtectedRoute>
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <WishlistPage />
            </motion.div>
          </ProtectedRoute>
        } />
        <Route path="/certificates" element={
          <ProtectedRoute>
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <CertificatesPage />
            </motion.div>
          </ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute>
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <SettingsPage />
            </motion.div>
          </ProtectedRoute>
        } />
        <Route path="/mentors" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <MentorsPage />
          </motion.div>
        } />
        <Route path="/pricing" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <PricingPage />
          </motion.div>
        } />
        <Route path="/enterprise" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <EnterprisePage />
          </motion.div>
        } />
        <Route path="/discussions" element={
          <ProtectedRoute>
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <DiscussionsPage />
            </motion.div>
          </ProtectedRoute>
        } />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <AnimatedRoutes />
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
