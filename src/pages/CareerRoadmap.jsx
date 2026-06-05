import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import { HiOutlineMap, HiOutlineSparkles, HiOutlineTrash, HiOutlineFlag, HiOutlineCalendar } from 'react-icons/hi2';

export default function CareerRoadmap() {
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [careerGoal, setCareerGoal] = useState('');
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);

  useEffect(() => {
    fetchRoadmaps();
  }, []);

  const fetchRoadmaps = async () => {
    try {
      const { data } = await api.get('/roadmaps');
      setRoadmaps(data);
      if (data.length > 0) setSelectedRoadmap(data[0]);
    } catch {
      toast.error('Failed to load roadmaps');
    } finally {
      setLoading(false);
    }
  };

  const generateRoadmap = async () => {
    if (!careerGoal.trim()) { toast.error('Enter a career goal'); return; }
    setGenerating(true);
    try {
      const { data } = await api.post('/roadmaps/generate', { career_goal: careerGoal });
      await fetchRoadmaps();
      setSelectedRoadmap(data);
      setCareerGoal('');
      toast.success('Roadmap generated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Generation failed');
    } finally {
      setGenerating(false);
    }
  };

  const deleteRoadmap = async (id) => {
    if (!confirm('Delete this roadmap?')) return;
    try {
      await api.delete(`/roadmaps/${id}`);
      setRoadmaps((prev) => prev.filter((r) => r.id !== id));
      if (selectedRoadmap?.id === id) setSelectedRoadmap(null);
      toast.success('Roadmap deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  if (loading) return <LoadingSpinner />;

  const TimelineItem = ({ item, color }) => (
    <div className="relative pl-8 pb-6 last:pb-0">
      <div className={`absolute left-0 top-1 w-4 h-4 rounded-full ${color} ring-4 ring-white dark:ring-gray-800`} />
      <div className="absolute left-[7px] top-5 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 last:hidden" />
      <div className="card !p-4">
        <div className="flex items-center gap-2 mb-2">
          <HiOutlineFlag className="w-4 h-4 text-gray-400" />
          <h4 className="font-semibold text-sm">{item.goal}</h4>
        </div>
        <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
          <HiOutlineCalendar className="w-3.5 h-3.5" /> {item.timeline}
        </p>
        {item.actions?.length > 0 && (
          <ul className="space-y-1">
            {item.actions.map((a, i) => (
              <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                <span className="text-primary-500 mt-1 text-xs">*</span> {a}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Career Roadmap</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Generate a personalized career roadmap with AI</p>
      </div>

      <div className="card">
        <div className="flex gap-2">
          <input value={careerGoal} onChange={(e) => setCareerGoal(e.target.value)} placeholder="e.g., Senior React Developer" className="input-field flex-1 !py-2" />
          <button onClick={generateRoadmap} disabled={generating} className="btn-primary flex items-center gap-2 !py-2 whitespace-nowrap">
            <HiOutlineSparkles className="w-5 h-5" />
            {generating ? 'Generating...' : 'Generate Roadmap'}
          </button>
        </div>
      </div>

      {generating && <LoadingSpinner text="AI is creating your career roadmap..." />}

      {!generating && roadmaps.length === 0 ? (
        <EmptyState icon={HiOutlineMap} title="No roadmaps yet" description="Enter your career goal above to generate a personalized roadmap." />
      ) : !generating && (
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Roadmap list */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider">Your Roadmaps</h3>
            {roadmaps.map((r) => (
              <div key={r.id} onClick={() => setSelectedRoadmap(r)}
                className={`card cursor-pointer transition-all !p-4 ${selectedRoadmap?.id === r.id ? 'ring-2 ring-primary-500' : 'hover:shadow-md'}`}>
                <p className="font-medium text-sm truncate">{r.title || r.career_target}</p>
                <p className="text-xs text-gray-500">{new Date(r.created_at).toLocaleDateString()}</p>
                <button onClick={(e) => { e.stopPropagation(); deleteRoadmap(r.id); }} className="text-red-400 hover:text-red-600 mt-2">
                  <HiOutlineTrash className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Timeline */}
          {selectedRoadmap && (
            <div className="lg:col-span-3 space-y-6">
              <div className="card bg-gradient-to-r from-primary-600 to-purple-600 !border-0 text-white">
                <h2 className="text-xl font-bold">{selectedRoadmap.title || selectedRoadmap.career_target}</h2>
                <p className="text-primary-100 text-sm mt-1">Your personalized career timeline</p>
              </div>

              {selectedRoadmap.short_term?.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-4 text-green-600 flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-green-500" /> Short Term (1-3 months)
                  </h3>
                  {selectedRoadmap.short_term.map((item, i) => (
                    <TimelineItem key={i} item={item} color="bg-green-500" />
                  ))}
                </div>
              )}

              {selectedRoadmap.medium_term?.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-4 text-blue-600 flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-blue-500" /> Medium Term (3-12 months)
                  </h3>
                  {selectedRoadmap.medium_term.map((item, i) => (
                    <TimelineItem key={i} item={item} color="bg-blue-500" />
                  ))}
                </div>
              )}

              {selectedRoadmap.long_term?.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-4 text-purple-600 flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-purple-500" /> Long Term (1-3 years)
                  </h3>
                  {selectedRoadmap.long_term.map((item, i) => (
                    <TimelineItem key={i} item={item} color="bg-purple-500" />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
