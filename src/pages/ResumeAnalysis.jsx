import { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import api from '../services/api';
import toast from 'react-hot-toast';
import ScoreCircle from '../components/ui/ScoreCircle';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import { HiOutlineDocumentText, HiOutlineCloudArrowUp, HiOutlineTrash, HiOutlineCheckCircle, HiOutlineExclamationCircle, HiOutlineLightBulb } from 'react-icons/hi2';

export default function ResumeAnalysis() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedResume, setSelectedResume] = useState(null);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const { data } = await api.get('/resumes');
      setResumes(data);
      if (data.length > 0) setSelectedResume(data[0]);
    } catch {
      toast.error('Failed to load resumes');
    } finally {
      setLoading(false);
    }
  };

  const onDrop = useCallback(async (acceptedFiles) => {
    if (acceptedFiles.length === 0) return;
    const file = acceptedFiles[0];
    const formData = new FormData();
    formData.append('resume', file);

    setUploading(true);
    try {
      const { data } = await api.post('/resumes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success(data.message);
      await fetchResumes();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024,
  });

  const deleteResume = async (id) => {
    if (!confirm('Delete this resume?')) return;
    try {
      await api.delete(`/resumes/${id}`);
      toast.success('Resume deleted');
      setResumes((prev) => prev.filter((r) => r.id !== id));
      if (selectedResume?.id === id) setSelectedResume(resumes.find((r) => r.id !== id) || null);
    } catch {
      toast.error('Failed to delete');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Resume Analysis</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Upload your resume for AI-powered analysis and scoring</p>
      </div>

      {/* Upload area */}
      <div
        {...getRootProps()}
        className={`card border-2 border-dashed cursor-pointer text-center py-12 transition-all ${
          isDragActive ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
        } ${uploading ? 'pointer-events-none opacity-60' : ''}`}
      >
        <input {...getInputProps()} />
        <HiOutlineCloudArrowUp className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        {uploading ? (
          <div>
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-3" />
            <p className="font-medium">Analyzing your resume with AI...</p>
            <p className="text-sm text-gray-500 mt-1">This may take a moment</p>
          </div>
        ) : (
          <>
            <p className="font-medium">{isDragActive ? 'Drop your file here' : 'Drag & drop your resume here'}</p>
            <p className="text-sm text-gray-500 mt-1">or click to browse. Supports PDF and DOCX (max 5MB)</p>
          </>
        )}
      </div>

      {resumes.length === 0 ? (
        <EmptyState icon={HiOutlineDocumentText} title="No resumes yet" description="Upload your first resume to get an AI-powered analysis with scoring and suggestions." />
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Resume list */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider">Your Resumes</h3>
            {resumes.map((r) => (
              <div
                key={r.id}
                onClick={() => setSelectedResume(r)}
                className={`card cursor-pointer transition-all ${selectedResume?.id === r.id ? 'ring-2 ring-primary-500' : 'hover:shadow-md'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate text-sm">{r.original_name}</p>
                    <p className="text-xs text-gray-500">{new Date(r.uploaded_at).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-lg font-bold ${r.score >= 70 ? 'text-green-500' : r.score >= 50 ? 'text-yellow-500' : 'text-red-500'}`}>
                      {r.score}
                    </span>
                    <button onClick={(e) => { e.stopPropagation(); deleteResume(r.id); }} className="p-1.5 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                      <HiOutlineTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Analysis details */}
          {selectedResume && (
            <div className="lg:col-span-2 space-y-6">
              <div className="card flex flex-col sm:flex-row items-center gap-6">
                <ScoreCircle score={selectedResume.score} label="Resume Score" />
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl font-bold mb-1">{selectedResume.original_name}</h3>
                  <p className="text-sm text-gray-500">Uploaded on {new Date(selectedResume.uploaded_at).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Strengths */}
              {selectedResume.strengths?.length > 0 && (
                <div className="card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4 text-green-600">
                    <HiOutlineCheckCircle className="w-5 h-5" /> Strengths
                  </h3>
                  <div className="space-y-2">
                    {selectedResume.strengths.map((s, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
                        <span className="text-green-500 mt-0.5">+</span>
                        <span className="text-sm">{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Weaknesses */}
              {selectedResume.weaknesses?.length > 0 && (
                <div className="card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4 text-red-600">
                    <HiOutlineExclamationCircle className="w-5 h-5" /> Areas to Improve
                  </h3>
                  <div className="space-y-2">
                    {selectedResume.weaknesses.map((w, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-xl">
                        <span className="text-red-500 mt-0.5">-</span>
                        <span className="text-sm">{w}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Suggestions */}
              {selectedResume.suggestions?.length > 0 && (
                <div className="card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4 text-primary-600">
                    <HiOutlineLightBulb className="w-5 h-5" /> Suggestions
                  </h3>
                  <div className="space-y-2">
                    {selectedResume.suggestions.map((s, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                        <span className="text-primary-500 mt-0.5 font-bold">{i + 1}.</span>
                        <span className="text-sm">{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
