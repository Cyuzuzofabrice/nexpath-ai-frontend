import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';
import { HiOutlineUser, HiOutlineLockClosed } from 'react-icons/hi2';

export default function Profile() {
  const { user, updateUser, fetchProfile } = useAuth();
  const [tab, setTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState({
    name: '', bio: '', phone: '', location: '', linkedin: '', github: '', career_goal: '', experience_level: 'student',
  });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const { data } = await api.get('/auth/profile');
      setProfile({
        name: data.name || '',
        bio: data.bio || '',
        phone: data.phone || '',
        location: data.location || '',
        linkedin: data.linkedin || '',
        github: data.github || '',
        career_goal: data.career_goal || '',
        experience_level: data.experience_level || 'student',
      });
    } catch {
      toast.error('Failed to load profile');
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put('/auth/profile', profile);
      updateUser(profile);
      toast.success('Profile updated!');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      await api.put('/auth/change-password', {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      toast.success('Password changed!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Profile Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your account and preferences</p>
      </div>

      {/* Avatar */}
      <div className="card flex items-center gap-4">
        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl flex items-center justify-center">
          <span className="text-white font-bold text-2xl">{user?.name?.charAt(0)?.toUpperCase()}</span>
        </div>
        <div>
          <h2 className="text-lg font-bold">{user?.name}</h2>
          <p className="text-sm text-gray-500">{user?.email}</p>
          <span className="text-xs px-2 py-0.5 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full capitalize">{user?.role}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button onClick={() => setTab('profile')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${tab === 'profile' ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800'}`}>
          <HiOutlineUser className="w-4 h-4" /> Profile
        </button>
        <button onClick={() => setTab('password')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${tab === 'password' ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800'}`}>
          <HiOutlineLockClosed className="w-4 h-4" /> Password
        </button>
      </div>

      {tab === 'profile' ? (
        <form onSubmit={handleUpdateProfile} className="card space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="input-field" placeholder="+1 234 567 890" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Location</label>
              <input value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })} className="input-field" placeholder="City, Country" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Experience Level</label>
              <select value={profile.experience_level} onChange={(e) => setProfile({ ...profile, experience_level: e.target.value })} className="input-field">
                <option value="student">Student</option>
                <option value="entry">Entry Level</option>
                <option value="mid">Mid Level</option>
                <option value="senior">Senior</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Career Goal</label>
            <input value={profile.career_goal} onChange={(e) => setProfile({ ...profile, career_goal: e.target.value })} className="input-field" placeholder="e.g., Full Stack Developer" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Bio</label>
            <textarea value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} rows={3} className="input-field" placeholder="Tell us about yourself..." />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-2">LinkedIn URL</label>
              <input value={profile.linkedin} onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })} className="input-field" placeholder="https://linkedin.com/in/..." />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">GitHub URL</label>
              <input value={profile.github} onChange={(e) => setProfile({ ...profile, github: e.target.value })} className="input-field" placeholder="https://github.com/..." />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleChangePassword} className="card space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">Current Password</label>
            <input type="password" value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} required className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">New Password</label>
            <input type="password" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} required minLength={6} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Confirm New Password</label>
            <input type="password" value={passwords.confirmPassword} onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })} required className="input-field" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
            {loading ? 'Changing...' : 'Change Password'}
          </button>
        </form>
      )}
    </div>
  );
}
