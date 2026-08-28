import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import DecisionCard from '../components/decision/DecisionCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import { useToast } from '../context/ToastContext';
import decisionService from '../services/decisionService';
import {
  FolderKanban,
  PlusCircle,
  Search,
  Filter,
  ArrowUpDown,
  Trash2,
  Sparkles,
} from 'lucide-react';

const CATEGORIES = [
  { value: 'All', label: 'All Categories' },
  { value: 'Education', label: 'Education' },
  { value: 'Technology', label: 'Technology' },
  { value: 'Career', label: 'Career' },
  { value: 'Business', label: 'Business' },
  { value: 'Product', label: 'Product' },
  { value: 'Finance', label: 'Finance' },
  { value: 'Personal', label: 'Personal' },
];

const SORT_OPTIONS = [
  { value: 'createdAt_desc', label: 'Newest First' },
  { value: 'score_desc', label: 'Highest Score' },
  { value: 'score_asc', label: 'Lowest Score' },
  { value: 'title_asc', label: 'Title (A-Z)' },
];

export const DecisionListPage = () => {
  const { showToast } = useToast();

  const [decisions, setDecisions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('createdAt_desc');

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [decisionToDelete, setDecisionToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchDecisions = async () => {
    try {
      setIsLoading(true);
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (category !== 'All') params.category = category;
      if (sort) params.sort = sort;

      const res = await decisionService.getDecisions(params);
      if (res.success) {
        setDecisions(res.data);
      }
    } catch (err) {
      console.error('Error fetching decisions:', err);
      showToast('Failed to load decisions', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchDecisions, 250);
    return () => clearTimeout(timer);
  }, [search, category, sort]);

  const handleDeletePrompt = (id, title) => {
    setDecisionToDelete({ id, title });
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!decisionToDelete) return;
    setIsDeleting(true);
    try {
      const res = await decisionService.deleteDecision(decisionToDelete.id);
      if (res.success) {
        showToast('Decision deleted successfully', 'success');
        setDecisions((prev) => prev.filter((d) => d._id !== decisionToDelete.id));
        setDeleteModalOpen(false);
      }
    } catch (err) {
      showToast('Failed to delete decision', 'error');
    } finally {
      setIsDeleting(false);
      setDecisionToDelete(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              My Decisions
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Search, filter, and review all saved decision models and sensitivity scenarios.
            </p>
          </div>

          <Link to="/decisions/new">
            <Button variant="primary" icon={PlusCircle} size="md">
              New Decision
            </Button>
          </Link>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1 w-full">
            <Input
              name="search"
              placeholder="Search by title, description, or objective..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={Search}
            />
          </div>

          <div className="w-full md:w-56">
            <Select
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={CATEGORIES}
            />
          </div>

          <div className="w-full md:w-48">
            <Select
              name="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              options={SORT_OPTIONS}
            />
          </div>
        </div>

        {/* Decisions Grid */}
        {isLoading ? (
          <div className="py-16">
            <LoadingSpinner size="lg" text="Filtering decision models..." />
          </div>
        ) : decisions.length === 0 ? (
          <EmptyState
            icon={FolderKanban}
            title="No decisions match your search"
            description={
              search || category !== 'All'
                ? 'Try clearing your filters or search keywords.'
                : 'Get started by creating your first multi-criteria decision model.'
            }
            action={
              <Link to="/decisions/new">
                <Button variant="primary" size="sm" icon={PlusCircle}>
                  Create Decision
                </Button>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {decisions.map((decision) => (
              <DecisionCard
                key={decision._id}
                decision={decision}
                onDelete={handleDeletePrompt}
              />
            ))}
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Decision Model"
        description="This action cannot be undone."
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Are you sure you want to permanently delete{' '}
            <strong className="text-slate-900 font-bold">"{decisionToDelete?.title}"</strong>?
          </p>
          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setDeleteModalOpen(false)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              icon={Trash2}
              isLoading={isDeleting}
              onClick={confirmDelete}
            >
              Confirm Delete
            </Button>
          </div>
        </div>
      </Modal>

      <Footer />
    </div>
  );
};

export default DecisionListPage;
