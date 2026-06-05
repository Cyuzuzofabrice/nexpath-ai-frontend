import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ProgressBar from '../components/ui/ProgressBar';
import { HiOutlineLightBulb, HiOutlinePlus, HiOutlineTrash, HiOutlineSparkles } from 'react-icons/hi2';

export default function SkillGap() {
  const [skills, setSkills] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [careerGoal, setCareerGoal] = useState('');
  const [newSkill, setNewSkill] = useState('');
  const [newLevel, setNewLevel] = useState('beginner');

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const { data } = await api.get('/skills');
      setSkills(data);
    } catch {
      toast.error('Failed to load skills');
    } finally {
      setLoading(false);
    }
  };

  const addSkill = async (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    try {
      const { data } = await api.post('/skills', { skill_name: newSkill, level: newLevel });
      setSkills((prev) => [...prev, { ...data, skill_name: newSkill, level: newLevel }]);
      setNewSkill('');
      toast.success('Skill added');
    } catch {
      toast.error('Failed to add skill');
    }
  };

  const deleteSkill = async (id) => {
    try {
      await api.delete(`/skills/${id}`);
      setSkills((prev) => prev.filter((s) => s.id !== id));
    } catch {
      toast.error('Failed to delete');
    }
  };

  const analyzeGap = async () => {
    if (!careerGoal.trim()) {
      toast.error('Please enter your career goal');
      return;
    }
    setAnalyzing(true);
    try {
      const { data } = await api.post('/skills/analyze', { career_goal: careerGoal });
      setAnalysis(data);
      toast.success('Analysis complete!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Analysis failed');
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const existingSkills = skills.filter((s) => !s.is_missing);
  const levelColors = { beginner: 'bg-blue-100 text-blue-700', intermediate: 'bg-yellow-100 text-yellow-700', advanced: 'bg-green-100 text-green-700', expert: 'bg-purple-100 text-purple-700' };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Skill Gap Analysis</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Compare your skills against industry requirements</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Current Skills */}
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold mb-4">Your Skills</h3>
            <form onSubmit={addSkill} className="flex gap-2 mb-4">
              <input value={newSkill} onChange={(e) => setNewSkill(e.target.value)} placeholder="Add a skill..." className="input-field flex-1 !py-2" />
              <select value={newLevel} onChange={(e) => setNewLevel(e.target.value)} className="input-field !w-auto !py-2">
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="expert">Expert</option>
              </select>
              <button type="submit" className="p-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700">
                <HiOutlinePlus className="w-5 h-5" />
              </button>
            </form>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {existingSkills.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">No skills added yet. Add skills or upload a resume.</p>
              ) : (
                existingSkills.map((s) => (
                  <div key={s.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">{s.skill_name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${levelColors[s.level] || 'bg-gray-100 text-gray-600'}`}>{s.level}</span>
                    </div>
                    <button onClick={() => deleteSkill(s.id)} className="text-red-400 hover:text-red-600 p-1">
                      <HiOutlineTrash className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Analysis */}
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold mb-4">Analyze Skill Gap</h3>
            <div className="flex gap-2">
              <input value={careerGoal} onChange={(e) => setCareerGoal(e.target.value)} placeholder="e.g., Full Stack Developer" className="input-field flex-1 !py-2" />
              <button onClick={analyzeGap} disabled={analyzing} className="btn-primary flex items-center gap-2 !py-2 whitespace-nowrap">
                <HiOutlineSparkles className="w-5 h-5" />
                {analyzing ? 'Analyzing...' : 'Analyze'}
              </button>
            </div>
          </div>

          {analyzing && <LoadingSpinner text="AI is analyzing your skill gap..." />}

          {analysis && !analyzing && (
            <>
              <div className="card">
                <h3 className="font-semibold mb-3">Match Score</h3>
                <ProgressBar value={analysis.match_percentage} label="Career Match" color={analysis.match_percentage >= 70 ? 'green' : analysis.match_percentage >= 40 ? 'orange' : 'red'} />
              </div>

              {analysis.missing_skills?.length > 0 && (
                <div className="card">
                  <h3 className="font-semibold mb-3 text-red-600">Missing Skills</h3>
                  <div className="space-y-2">
                    {analysis.missing_skills.map((s, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-xl">
                        <span className="text-sm font-medium">{s.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${s.priority === 'critical' ? 'bg-red-100 text-red-700' : s.priority === 'important' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'}`}>{s.priority}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {analysis.high_demand_skills?.length > 0 && (
                <div className="card">
                  <h3 className="font-semibold mb-3 text-green-600">High Demand Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {analysis.high_demand_skills.map((s, i) => (
                      <span key={i} className="px-3 py-1.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-full text-sm font-medium">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {analysis.recommended_certifications?.length > 0 && (
                <div className="card">
                  <h3 className="font-semibold mb-3 text-primary-600">Recommended Certifications</h3>
                  <div className="space-y-2">
                    {analysis.recommended_certifications.map((c, i) => (
                      <div key={i} className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                        <p className="font-medium text-sm">{c.name}</p>
                        <p className="text-xs text-gray-500">{c.provider}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
