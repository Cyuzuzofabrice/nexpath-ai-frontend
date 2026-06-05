import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import { HiOutlineBriefcase, HiOutlineSparkles, HiOutlineCurrencyDollar, HiOutlineArrowTrendingUp } from 'react-icons/hi2';

export default function CareerSuggestions() {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const fetchSuggestions = async () => {
    try {
      const { data } = await api.get('/career');
      setSuggestions(data);
    } catch {
      toast.error('Failed to load suggestions');
    } finally {
      setLoading(false);
    }
  };

  const generate = async () => {
    setGenerating(true);
    try {
      const { data } = await api.post('/career/generate');
      setSuggestions(data.suggestions);
      toast.success('Career suggestions generated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Generation failed');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const growthColors = { high: 'text-green-600 bg-green-50', medium: 'text-yellow-600 bg-yellow-50', low: 'text-red-600 bg-red-50' };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold">Career Suggestions</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">AI-powered career path recommendations based on your skills</p>
        </div>
        <button onClick={generate} disabled={generating} className="btn-primary flex items-center gap-2">
          <HiOutlineSparkles className="w-5 h-5" />
          {generating ? 'Generating...' : 'Generate Suggestions'}
        </button>
      </div>

      {generating && <LoadingSpinner text="AI is analyzing career paths for you..." />}

      {suggestions.length === 0 && !generating ? (
        <EmptyState icon={HiOutlineBriefcase} title="No suggestions yet"
          description="Click 'Generate Suggestions' to get AI-powered career recommendations based on your skills."
          action={<button onClick={generate} className="btn-primary">Generate Now</button>} />
      ) : !generating && (
        <div className="grid md:grid-cols-2 gap-6">
          {suggestions.map((s, i) => (
            <div key={s.id || i} className="card hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold">{s.role_title}</h3>
                  {s.industry && <p className="text-sm text-gray-500">{s.industry}</p>}
                </div>
                <div className="text-right">
                  <ProgressBar value={s.match_score} label="" color={s.match_score >= 70 ? 'green' : s.match_score >= 40 ? 'orange' : 'red'} />
                  <span className="text-xs text-gray-500">{s.match_score}% match</span>
                </div>
              </div>

              {s.description && <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{s.description}</p>}

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <HiOutlineCurrencyDollar className="w-4 h-4 text-green-500" />
                  <span className="text-xs font-medium">{s.salary_range}</span>
                </div>
                <div className={`flex items-center gap-2 p-2 rounded-lg ${growthColors[s.growth_potential] || 'bg-gray-50'}`}>
                  <HiOutlineArrowTrendingUp className="w-4 h-4" />
                  <span className="text-xs font-medium capitalize">{s.growth_potential} growth</span>
                </div>
              </div>

              {s.required_skills?.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Required Skills</p>
                  <div className="flex flex-wrap gap-1.5">
                    {s.required_skills.map((skill, j) => (
                      <span key={j} className="text-xs px-2.5 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full">{skill}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
