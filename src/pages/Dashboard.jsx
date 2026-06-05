import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import StatCard from '../components/ui/StatCard';
import ScoreCircle from '../components/ui/ScoreCircle';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ProgressBar from '../components/ui/ProgressBar';
import {
  HiOutlineDocumentText,
  HiOutlineLightBulb,
  HiOutlineMap,
  HiOutlineChatBubbleLeftRight,
  HiOutlineAcademicCap,
  HiOutlineTrophy,
  HiOutlineArrowRight,
} from 'react-icons/hi2';

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const { data: d } = await api.get('/dashboard');
      setData(d);
    } catch {
      // Fail silently, show empty state
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading dashboard..." />;

  const quickActions = [
    { path: '/resume-analysis', label: 'Upload Resume', icon: HiOutlineDocumentText, color: 'bg-blue-500' },
    { path: '/skill-gap', label: 'Analyze Skills', icon: HiOutlineLightBulb, color: 'bg-green-500' },
    { path: '/career-roadmap', label: 'Create Roadmap', icon: HiOutlineMap, color: 'bg-purple-500' },
    { path: '/interview-prep', label: 'Practice Interview', icon: HiOutlineChatBubbleLeftRight, color: 'bg-orange-500' },
  ];

  const learningProgress = data?.stats?.totalResources > 0
    ? Math.round((data.stats.completedResources / data.stats.totalResources) * 100)
    : 0;

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="card bg-gradient-to-br from-primary-600 to-purple-700 !border-0 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-1">Welcome back, {user?.name?.split(' ')[0]}!</h1>
            <p className="text-primary-100">
              {data?.user?.career_goal ? `Working towards: ${data.user.career_goal}` : 'Set your career goal in your profile to get personalized recommendations.'}
            </p>
          </div>
          {data?.resumeScore != null && (
            <ScoreCircle score={data.resumeScore} size={90} label="Resume Score" />
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((a) => (
            <Link key={a.path} to={a.path} className="card group hover:shadow-md hover:-translate-y-0.5 transition-all text-center py-5">
              <div className={`w-12 h-12 ${a.color} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                <a.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm font-medium">{a.label}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Skills" value={data?.stats?.skills || 0} subtitle={`${data?.stats?.missingSkills || 0} gaps found`} icon={HiOutlineLightBulb} color="green" />
        <StatCard title="Active Roadmaps" value={data?.stats?.activeRoadmaps || 0} icon={HiOutlineMap} color="purple" />
        <StatCard title="Saved Questions" value={data?.stats?.savedQuestions || 0} icon={HiOutlineChatBubbleLeftRight} color="orange" />
        <StatCard title="Resources" value={data?.stats?.totalResources || 0} subtitle={`${data?.stats?.completedResources || 0} completed`} icon={HiOutlineAcademicCap} color="blue" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Learning Progress */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Learning Progress</h3>
          <ProgressBar value={learningProgress} label="Overall Completion" color="primary" />
          <div className="mt-4">
            <Link to="/learning-resources" className="text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline inline-flex items-center gap-1">
              View Resources <HiOutlineArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Achievements */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Achievements</h3>
          {data?.achievements?.length > 0 ? (
            <div className="space-y-3">
              {data.achievements.map((a) => (
                <div key={a.id} className="flex items-center gap-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
                  <HiOutlineTrophy className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{a.title}</p>
                    <p className="text-xs text-gray-500">{a.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-sm">Complete actions to earn achievements!</p>
          )}
        </div>
      </div>

      {/* Recent Activity */}
      {data?.recentAnalyses?.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {data.recentAnalyses.map((a, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary-50 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                    <HiOutlineDocumentText className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="text-sm font-medium capitalize">{a.type.replace('_', ' ')} Analysis</span>
                </div>
                <span className="text-xs text-gray-500">{new Date(a.created_at).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
