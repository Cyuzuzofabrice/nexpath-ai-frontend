import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ResumeAnalysis from './pages/ResumeAnalysis';
import SkillGap from './pages/SkillGap';
import CareerRoadmap from './pages/CareerRoadmap';
import InterviewPrep from './pages/InterviewPrep';
import LearningResources from './pages/LearningResources';
import CareerSuggestions from './pages/CareerSuggestions';
import Profile from './pages/Profile';
import AdminPanel from './pages/AdminPanel';
import ChatBot from './components/ui/ChatBot';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
};

export default function App() {
  const { user } = useAuth();

  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 4000, style: { borderRadius: '12px', background: '#333', color: '#fff' } }} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
        <Route path="/resume-analysis" element={<ProtectedRoute><Layout><ResumeAnalysis /></Layout></ProtectedRoute>} />
        <Route path="/skill-gap" element={<ProtectedRoute><Layout><SkillGap /></Layout></ProtectedRoute>} />
        <Route path="/career-roadmap" element={<ProtectedRoute><Layout><CareerRoadmap /></Layout></ProtectedRoute>} />
        <Route path="/interview-prep" element={<ProtectedRoute><Layout><InterviewPrep /></Layout></ProtectedRoute>} />
        <Route path="/learning-resources" element={<ProtectedRoute><Layout><LearningResources /></Layout></ProtectedRoute>} />
        <Route path="/career-suggestions" element={<ProtectedRoute><Layout><CareerSuggestions /></Layout></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Layout><Profile /></Layout></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute adminOnly><Layout><AdminPanel /></Layout></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {user && <ChatBot />}
    </>
  );
}
