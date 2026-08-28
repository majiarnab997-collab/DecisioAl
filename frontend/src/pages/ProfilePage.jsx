import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import analyticsService from '../services/analyticsService';
import { User, Mail, Calendar, FolderKanban, Shield, Save } from 'lucide-react';

export const ProfilePage = () => {
  const { user, updateUserProfile } = useAuth();
  const { showToast } = useToast();

  const [name, setName] = useState(user?.name || '');
  const [isSaving, setIsSaving] = useState(false);
  const [totalDecisions, setTotalDecisions] = useState(0);

  useEffect(() => {
    if (user?.name) setName(user.name);

    const loadStats = async () => {
      try {
        const res = await analyticsService.getUserAnalytics();
        if (res.success && res.data) {
          setTotalDecisions(res.data.totalDecisions || 0);
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadStats();
  }, [user]);

  const handleUpdateName = async (e) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      showToast('Name must be at least 2 characters', 'error');
      return;
    }

    setIsSaving(true);
    const result = await updateUserProfile({ name: name.trim() });
    setIsSaving(false);

    if (result.success) {
      showToast('Profile name updated successfully', 'success');
    } else {
      showToast(result.message || 'Failed to update profile', 'error');
    }
  };

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Recently';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Account Profile
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your personal credentials, identity, and account preferences.
          </p>
        </div>

        {/* User Summary Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-indigo-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-md shadow-indigo-200 flex-shrink-0">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>

          <div className="space-y-1 text-center sm:text-left flex-1">
            <h2 className="text-xl font-bold text-slate-900">{user?.name}</h2>
            <p className="text-xs text-slate-500 flex items-center justify-center sm:justify-start gap-1.5">
              <Mail className="w-3.5 h-3.5" />
              <span>{user?.email}</span>
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-400 pt-2">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" /> Member since {joinDate}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-indigo-600 font-semibold">
                <FolderKanban className="w-3.5 h-3.5" /> {totalDecisions} Decisions Created
              </span>
            </div>
          </div>
        </div>

        {/* Edit Profile Form */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-900 text-base pb-3 border-b border-slate-100">
            Personal Details
          </h3>

          <form onSubmit={handleUpdateName} className="space-y-4 max-w-md">
            <Input
              label="Full Name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={User}
              required
            />

            <div className="w-full">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="block w-full rounded-lg border border-slate-200 bg-slate-100 text-slate-500 px-3.5 py-2 text-sm cursor-not-allowed"
              />
              <p className="text-[11px] text-slate-400 mt-1">Email address cannot be changed.</p>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="md"
                icon={Save}
                isLoading={isSaving}
              >
                Save Changes
              </Button>
            </div>
          </form>
        </div>

        {/* Security & Authentication Info */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <Shield className="w-4 h-4 text-emerald-600" />
            <h3>Security & Data Isolation</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            All decision criteria, values, sensitivity calculations, and AI recommendations are protected with JWT authentication and strict MongoDB user ownership isolation (`decision.userId === authenticatedUser.id`).
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProfilePage;
