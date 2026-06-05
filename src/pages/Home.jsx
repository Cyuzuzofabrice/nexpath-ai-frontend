import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  HiOutlineDocumentText,
  HiOutlineLightBulb,
  HiOutlineMap,
  HiOutlineChatBubbleLeftRight,
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineArrowRight,
  HiSun,
  HiMoon,
} from 'react-icons/hi2';

const features = [
  { icon: HiOutlineDocumentText, title: 'Resume Analysis', desc: 'Get AI-powered scoring, strengths, weaknesses, and improvement suggestions for your resume.' },
  { icon: HiOutlineLightBulb, title: 'Skill Gap Analysis', desc: 'Discover which skills you need to land your dream job and get certification recommendations.' },
  { icon: HiOutlineMap, title: 'Career Roadmap', desc: 'Generate personalized short, medium, and long-term career goals with actionable steps.' },
  { icon: HiOutlineChatBubbleLeftRight, title: 'Interview Prep', desc: 'Practice with AI-generated technical, behavioral, and role-specific interview questions.' },
  { icon: HiOutlineAcademicCap, title: 'Learning Resources', desc: 'Get curated courses, certifications, and project recommendations tailored to your goals.' },
  { icon: HiOutlineBriefcase, title: 'Career Suggestions', desc: 'Discover job roles that match your skills with salary expectations and growth insights.' },
];

export default function Home() {
  const { user } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <span className="font-bold text-xl gradient-text">NexPath AI</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/about" className="hidden sm:block text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors px-3 py-2">About</Link>
            <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              {darkMode ? <HiSun className="w-5 h-5 text-yellow-400" /> : <HiMoon className="w-5 h-5" />}
            </button>
            {user ? (
              <Link to="/dashboard" className="btn-primary text-sm !py-2 !px-4">Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 px-3 py-2">Sign In</Link>
                <Link to="/register" className="btn-primary text-sm !py-2 !px-4">Get Started</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            AI-Powered Career Mentoring
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
            Your AI Career
            <span className="gradient-text block">Mentor Awaits</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
            Upload your resume and let AI analyze your skills, identify gaps, create career roadmaps, and prepare you for interviews — all in one platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="btn-primary flex items-center gap-2 text-lg !px-8 !py-4">
              Start Free <HiOutlineArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/about" className="btn-secondary flex items-center gap-2 text-lg !px-8 !py-4">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything You Need to <span className="gradient-text">Level Up</span></h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Powered by advanced AI to give you personalized career guidance at every step.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="card group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-100 dark:group-hover:bg-primary-900/50 transition-colors">
                  <f.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '10K+', label: 'Resumes Analyzed' },
              { value: '95%', label: 'User Satisfaction' },
              { value: '50+', label: 'Career Paths' },
              { value: '24/7', label: 'AI Mentoring' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="card !p-12 bg-gradient-to-br from-primary-600 to-purple-700 !border-0 text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Transform Your Career?</h2>
            <p className="text-primary-100 mb-8 text-lg max-w-xl mx-auto">Join thousands of students and professionals using AI to accelerate their career growth.</p>
            <Link to="/register" className="inline-flex items-center gap-2 bg-white text-primary-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg">
              Get Started for Free <HiOutlineArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">N</span>
            </div>
            <span className="font-semibold gradient-text">NexPath AI</span>
          </div>
          <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} NexPath AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
