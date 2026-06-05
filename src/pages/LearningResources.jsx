import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import { HiOutlineAcademicCap, HiOutlineSparkles, HiOutlineTrash, HiOutlineCheckCircle, HiOutlineArrowTopRightOnSquare } from 'react-icons/hi2';

export default function LearningResources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [careerGoal, setCareerGoal] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const { data } = await api.get('/learning');
      setResources(data);
    } catch {
      toast.error('Failed to load resources');
    } finally {
      setLoading(false);
    }
  };

  const generate = async () => {
    if (!careerGoal.trim()) { toast.error('Enter a career goal'); return; }
    setGenerating(true);
    try {
      const { data } = await api.post('/learning/generate', { career_goal: careerGoal });
      setResources((prev) => [...data.resources, ...prev]);
      toast.success('Resources generated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Generation failed');
    } finally {
      setGenerating(false);
    }
  };

  const toggleComplete = async (id) => {
    try {
      await api.put(`/learning/${id}/toggle`);
      setResources((prev) => prev.map((r) => r.id === id ? { ...r, is_completed: !r.is_completed } : r));
    } catch {
      toast.error('Failed to update');
    }
  };

  const deleteResource = async (id) => {
    try {
      await api.delete(`/learning/${id}`);
      setResources((prev) => prev.filter((r) => r.id !== id));
    } catch {
      toast.error('Failed to delete');
    }
  };

  if (loading) return <LoadingSpinner />;

  const filtered = filter === 'all' ? resources : filter === 'completed' ? resources.filter((r) => r.is_completed) : resources.filter((r) => r.type === filter);
  const completed = resources.filter((r) => r.is_completed).length;
  const typeIcons = { course: '📚', certification: '🎓', documentation: '📄', youtube: '▶️', project: '🛠️' };
  const typeColors = { course: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30', certification: 'bg-purple-50 text-purple-700 dark:bg-purple-900/30', documentation: 'bg-gray-50 text-gray-700 dark:bg-gray-700', youtube: 'bg-red-50 text-red-700 dark:bg-red-900/30', project: 'bg-green-50 text-green-700 dark:bg-green-900/30' };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Learning Resources</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">AI-curated learning materials for your career goals</p>
      </div>

      <div className="card">
        <div className="flex gap-2">
          <input value={careerGoal} onChange={(e) => setCareerGoal(e.target.value)} placeholder="e.g., Machine Learning Engineer" className="input-field flex-1 !py-2" />
          <button onClick={generate} disabled={generating} className="btn-primary flex items-center gap-2 !py-2 whitespace-nowrap">
            <HiOutlineSparkles className="w-5 h-5" />
            {generating ? 'Finding...' : 'Find Resources'}
          </button>
        </div>
      </div>

      {resources.length > 0 && (
        <div className="card">
          <ProgressBar value={completed} max={resources.length} label={`Learning Progress (${completed}/${resources.length})`} color="green" />
        </div>
      )}

      {generating && <LoadingSpinner text="AI is finding the best resources for you..." />}

      {resources.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {['all', 'completed', 'course', 'certification', 'documentation', 'youtube', 'project'].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === f ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 && !generating ? (
        <EmptyState icon={HiOutlineAcademicCap} title="No resources yet" description="Enter your career goal to get AI-curated learning resources." />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((r) => (
            <div key={r.id} className={`card transition-all ${r.is_completed ? 'opacity-75' : ''}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full ${typeColors[r.type] || 'bg-gray-100'}`}>
                      {typeIcons[r.type]} {r.type}
                    </span>
                    {r.provider && <span className="text-xs text-gray-500">{r.provider}</span>}
                  </div>
                  <h3 className={`font-medium text-sm ${r.is_completed ? 'line-through' : ''}`}>{r.title}</h3>
                  {r.description && <p className="text-xs text-gray-500 mt-1">{r.description}</p>}
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => toggleComplete(r.id)}
                    className={`p-1.5 rounded-lg transition-colors ${r.is_completed ? 'text-green-600 bg-green-50' : 'text-gray-400 hover:text-green-600'}`}>
                    <HiOutlineCheckCircle className="w-5 h-5" />
                  </button>
                  {r.url && (
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="p-1.5 text-gray-400 hover:text-primary-600 rounded-lg">
                      <HiOutlineArrowTopRightOnSquare className="w-5 h-5" />
                    </a>
                  )}
                  <button onClick={() => deleteResource(r.id)} className="p-1.5 text-red-400 hover:text-red-600 rounded-lg">
                    <HiOutlineTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
