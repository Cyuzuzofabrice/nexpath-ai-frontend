import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { HiSun, HiMoon, HiOutlineArrowRight } from 'react-icons/hi2';

export default function About() {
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
            <Link to="/" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white px-3 py-2">Home</Link>
            <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              {darkMode ? <HiSun className="w-5 h-5 text-yellow-400" /> : <HiMoon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-28 pb-20 px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6">About <span className="gradient-text">NexPath AI</span></h1>

        <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
          <div className="card">
            <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              NexPath AI is on a mission to democratize career mentorship through artificial intelligence. We believe every student, recent graduate, and career changer deserves access to expert-level career guidance, regardless of their background or network.
            </p>
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold mb-3">What We Do</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">Our AI-powered platform provides:</p>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li className="flex items-start gap-2"><span className="text-primary-500 mt-1">*</span> Intelligent resume analysis with actionable improvement suggestions</li>
              <li className="flex items-start gap-2"><span className="text-primary-500 mt-1">*</span> Skill gap identification against industry-standard requirements</li>
              <li className="flex items-start gap-2"><span className="text-primary-500 mt-1">*</span> Personalized career roadmaps with milestone-based goals</li>
              <li className="flex items-start gap-2"><span className="text-primary-500 mt-1">*</span> Interview preparation with AI-generated questions and guidance</li>
              <li className="flex items-start gap-2"><span className="text-primary-500 mt-1">*</span> Curated learning resources and certification recommendations</li>
              <li className="flex items-start gap-2"><span className="text-primary-500 mt-1">*</span> Career path suggestions with salary and growth insights</li>
            </ul>
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold mb-3">Who It's For</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {['University Students', 'Recent Graduates', 'Entry-Level Job Seekers', 'Career Changers'].map((t, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                  <div className="w-8 h-8 bg-primary-500 text-white rounded-lg flex items-center justify-center text-sm font-bold">{i + 1}</div>
                  <span className="font-medium">{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold mb-3">Our Technology</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Built with React, Node.js, and MySQL, NexPath AI integrates with leading AI models (OpenAI GPT and Google Gemini) to deliver intelligent, context-aware career advice. Our platform processes your resume, skills, and career goals to provide highly personalized recommendations.
            </p>
          </div>

          <div className="text-center pt-8">
            <Link to="/register" className="btn-primary inline-flex items-center gap-2 text-lg !px-8 !py-4">
              Start Your Journey <HiOutlineArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
