import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import { HiOutlineChatBubbleLeftRight, HiOutlineSparkles, HiOutlineBookmark, HiOutlineTrash, HiOutlineChevronDown, HiOutlineChevronUp } from 'react-icons/hi2';

export default function InterviewPrep() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [role, setRole] = useState('');
  const [category, setCategory] = useState('technical');
  const [expandedId, setExpandedId] = useState(null);
  const [answers, setAnswers] = useState({});
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const { data } = await api.get('/interview');
      setQuestions(data);
    } catch {
      toast.error('Failed to load questions');
    } finally {
      setLoading(false);
    }
  };

  const generate = async () => {
    if (!role.trim()) { toast.error('Enter a role'); return; }
    setGenerating(true);
    try {
      const { data } = await api.post('/interview/generate', { role, category });
      setQuestions((prev) => [...data.questions, ...prev]);
      toast.success(`${data.questions.length} questions generated!`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Generation failed');
    } finally {
      setGenerating(false);
    }
  };

  const toggleSave = async (id) => {
    try {
      await api.put(`/interview/${id}/save`);
      setQuestions((prev) => prev.map((q) => q.id === id ? { ...q, is_saved: !q.is_saved } : q));
    } catch {
      toast.error('Failed to save');
    }
  };

  const saveAnswer = async (id) => {
    try {
      await api.put(`/interview/${id}/answer`, { user_answer: answers[id] });
      setQuestions((prev) => prev.map((q) => q.id === id ? { ...q, user_answer: answers[id] } : q));
      toast.success('Answer saved');
    } catch {
      toast.error('Failed to save answer');
    }
  };

  const deleteQuestion = async (id) => {
    try {
      await api.delete(`/interview/${id}`);
      setQuestions((prev) => prev.filter((q) => q.id !== id));
    } catch {
      toast.error('Failed to delete');
    }
  };

  if (loading) return <LoadingSpinner />;

  const filtered = filter === 'all' ? questions : filter === 'saved' ? questions.filter((q) => q.is_saved) : questions.filter((q) => q.category === filter);
  const categoryColors = { technical: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300', behavioral: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300', role_specific: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' };
  const difficultyColors = { easy: 'text-green-600', medium: 'text-yellow-600', hard: 'text-red-600' };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Interview Preparation</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Practice with AI-generated interview questions</p>
      </div>

      <div className="card">
        <div className="flex flex-col sm:flex-row gap-3">
          <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g., React Developer" className="input-field flex-1 !py-2" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-field !w-auto !py-2">
            <option value="technical">Technical</option>
            <option value="behavioral">Behavioral</option>
            <option value="role_specific">Role-Specific</option>
          </select>
          <button onClick={generate} disabled={generating} className="btn-primary flex items-center gap-2 !py-2 whitespace-nowrap">
            <HiOutlineSparkles className="w-5 h-5" />
            {generating ? 'Generating...' : 'Generate'}
          </button>
        </div>
      </div>

      {generating && <LoadingSpinner text="AI is generating interview questions..." />}

      {/* Filters */}
      {questions.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {['all', 'saved', 'technical', 'behavioral', 'role_specific'].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === f ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
              {f === 'role_specific' ? 'Role-Specific' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 && !generating ? (
        <EmptyState icon={HiOutlineChatBubbleLeftRight} title="No questions yet" description="Enter a job role above and generate practice questions." />
      ) : (
        <div className="space-y-3">
          {filtered.map((q) => (
            <div key={q.id} className="card !p-0 overflow-hidden">
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${categoryColors[q.category] || 'bg-gray-100'}`}>{q.category?.replace('_', '-')}</span>
                      <span className={`text-xs font-medium ${difficultyColors[q.difficulty] || ''}`}>{q.difficulty}</span>
                    </div>
                    <p className="font-medium text-sm">{q.question}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => toggleSave(q.id)} className={`p-1.5 rounded-lg transition-colors ${q.is_saved ? 'text-primary-600 bg-primary-50' : 'text-gray-400 hover:text-primary-600'}`}>
                      <HiOutlineBookmark className="w-5 h-5" />
                    </button>
                    <button onClick={() => setExpandedId(expandedId === q.id ? null : q.id)} className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg">
                      {expandedId === q.id ? <HiOutlineChevronUp className="w-5 h-5" /> : <HiOutlineChevronDown className="w-5 h-5" />}
                    </button>
                    <button onClick={() => deleteQuestion(q.id)} className="p-1.5 text-red-400 hover:text-red-600 rounded-lg">
                      <HiOutlineTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {expandedId === q.id && (
                <div className="border-t border-gray-100 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-800/50 space-y-3">
                  {q.sample_answer && (
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Sample Answer</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{q.sample_answer}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Your Answer</p>
                    <textarea
                      value={answers[q.id] ?? q.user_answer ?? ''}
                      onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                      placeholder="Write your practice answer here..."
                      rows={3}
                      className="input-field text-sm"
                    />
                    <button onClick={() => saveAnswer(q.id)} className="mt-2 btn-primary !py-1.5 !px-4 text-sm">Save Answer</button>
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
