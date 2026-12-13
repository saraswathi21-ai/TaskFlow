
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  LayoutDashboard,
  ListTodo,
  CheckCircle2,
  Clock,
  Plus,
  Search,
  LogOut,
  Trash2,
  Pencil,
  X,
  CalendarDays,
  RefreshCw
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import API from '../services/api';

const initialForm = {
  title: '',
  description: '',
  priority: 'Medium',
  status: 'Pending',
  category: 'General',
  dueDate: ''
};

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);

  const [statsData, setStatsData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0
  });

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [form, setForm] = useState(initialForm);

  // Fetch tasks from backend
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response = await API.get('/tasks', {
        params: {
          search: search || undefined,
          status: status || undefined,
          priority: priority || undefined,
          sortBy,
          order
        }
      });

      setTasks(response.data.tasks || []);
    } catch (error) {
      setError(
        error.response?.data?.message || 'Unable to load tasks.'
      );
    } finally {
      setLoading(false);
    }
  }, [search, status, priority, sortBy, order]);

  // Fetch statistics from MongoDB
  const fetchStats = useCallback(async () => {
    try {
      const response = await API.get('/tasks/stats');
      setStatsData(response.data.stats);
    } catch (error) {
      console.error('Failed to fetch statistics:', error);
    }
  }, []);

  // Fetch data when component loads or filters change
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  // Refresh tasks and statistics
  const refreshDashboard = async () => {
    await Promise.all([
      fetchTasks(),
      fetchStats()
    ]);
  };

  // Reset form
  const resetForm = () => {
    setForm({ ...initialForm });
    setEditingTask(null);
    setShowForm(false);
  };

  // Create or update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert('Please enter a task title.');
      return;
    }

    try {
      setSaving(true);

      const payload = {
        ...form,
        title: form.title.trim(),
        dueDate: form.dueDate || null
      };

      if (editingTask) {
        await API.put(`/tasks/${editingTask._id}`, payload);
      } else {
        await API.post('/tasks', payload);
      }

      resetForm();
      await refreshDashboard();

    } catch (error) {
      alert(
        error.response?.data?.errors?.[0]?.message ||
        error.response?.data?.message ||
        'Unable to save task.'
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingTask(task);

    setForm({
      title: task.title,
      description: task.description || '',
      priority: task.priority || 'Medium',
      status: task.status || 'Pending',
      category: task.category || 'General',
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().split('T')[0]
        : ''
    });

    setShowForm(true);
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await API.delete(`/tasks/${id}`);
      await refreshDashboard();
    } catch (error) {
      alert(
        error.response?.data?.message || 'Unable to delete task.'
      );
    }
  };

  // Logout
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Backend statistics
  const stats = [
    {
      title: 'Total Tasks',
      value: statsData.total,
      icon: ListTodo,
      color: 'bg-indigo-100 text-indigo-600'
    },
    {
      title: 'Completed',
      value: statsData.completed,
      icon: CheckCircle2,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Pending',
      value: statsData.pending,
      icon: Clock,
      color: 'bg-amber-100 text-amber-600'
    },
    {
      title: 'In Progress',
      value: statsData.inProgress,
      icon: LayoutDashboard,
      color: 'bg-blue-100 text-blue-600'
    }
  ];

  const completionRate = statsData.total
    ? Math.round(
        (statsData.completed / statsData.total) * 100
      )
    : 0;

  return (
    <div className="min-h-screen bg-slate-100 md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-white p-6 shadow-sm md:min-h-screen md:w-64">
        <h1 className="text-2xl font-bold text-indigo-600">
          TaskFlow
        </h1>

        <p className="mt-2 text-xs text-slate-400">
          ORGANIZE YOUR WORK
        </p>

        <nav className="mt-10 space-y-3">
          <div className="flex items-center gap-3 rounded-lg bg-indigo-50 px-4 py-3 font-medium text-indigo-600">
            <LayoutDashboard size={20} />
            Dashboard
          </div>

          <div className="flex items-center gap-3 px-4 py-3 text-slate-500">
            <ListTodo size={20} />
            My Tasks
          </div>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-8 flex items-center gap-3 rounded-lg px-4 py-3 text-red-500 hover:bg-red-50"
        >
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-5 md:p-8">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Welcome back, {user?.name || 'User'}!
            </h2>

            <p className="mt-1 text-slate-500">
              Here's what's happening with your tasks.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={refreshDashboard}
              className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-600 hover:bg-slate-50"
              title="Refresh dashboard"
            >
              <RefreshCw size={18} />
            </button>

            <button
              onClick={() => {
                setEditingTask(null);
                setForm({ ...initialForm });
                setShowForm(true);
              }}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700"
            >
              <Plus size={20} />
              Add Task
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">
                    {item.title}
                  </p>

                  <div className={`rounded-lg p-3 ${item.color}`}>
                    <Icon size={22} />
                  </div>
                </div>

                <h3 className="mt-4 text-3xl font-bold text-slate-800">
                  {item.value}
                </h3>
              </div>
            );
          })}
        </div>

        {/* Completion Progress */}
        <div className="mt-6 rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">
              Overall Completion
            </h3>

            <span className="font-bold text-indigo-600">
              {completionRate}%
            </span>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>

          <p className="mt-2 text-sm text-slate-500">
            {statsData.completed} of {statsData.total} tasks completed
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mt-8 rounded-xl bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-lg font-bold text-slate-800">
              My Tasks
            </h3>

            <div className="flex flex-wrap gap-3">

              {/* Search */}
              <div className="flex items-center gap-2 rounded-lg border px-3">
                <Search size={18} className="text-slate-400" />

                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-36 py-2 outline-none sm:w-48"
                />
              </div>

              {/* Status Filter */}
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded-lg border px-3 py-2 outline-none"
              >
                <option value="">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

              {/* Priority Filter */}
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="rounded-lg border px-3 py-2 outline-none"
              >
                <option value="">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              {/* Sorting */}
              <select
                value={`${sortBy}-${order}`}
                onChange={(e) => {
                  const [field, direction] = e.target.value.split('-');
                  setSortBy(field);
                  setOrder(direction);
                }}
                className="rounded-lg border px-3 py-2 outline-none"
              >
                <option value="createdAt-desc">Newest First</option>
                <option value="createdAt-asc">Oldest First</option>
                <option value="title-asc">Title A-Z</option>
                <option value="title-desc">Title Z-A</option>
                <option value="dueDate-asc">Due Date</option>
                <option value="priority-desc">Priority</option>
              </select>
            </div>
          </div>

          {/* Task List */}
          <div className="mt-6 space-y-4">

            {loading ? (
              <p className="py-10 text-center text-slate-500">
                Loading tasks...
              </p>
            ) : error ? (
              <div className="rounded-lg bg-red-50 p-5 text-center text-red-600">
                {error}

                <button
                  onClick={fetchTasks}
                  className="ml-2 font-semibold underline"
                >
                  Retry
                </button>
              </div>
            ) : tasks.length === 0 ? (
              <p className="py-10 text-center text-slate-500">
                No tasks found. Create your first task!
              </p>
            ) : (
              tasks.map((task) => (
                <div
                  key={task._id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-100 p-4 hover:bg-slate-50"
                >
                  <div className="min-w-0 flex-1">
                    <h4
                      className={`font-semibold ${
                        task.status === 'Completed'
                          ? 'text-slate-400 line-through'
                          : 'text-slate-800'
                      }`}
                    >
                      {task.title}
                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      {task.description || 'No description'}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-600">
                        {task.category || 'General'}
                      </span>

                      <span className="rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-700">
                        {task.priority}
                      </span>

                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-700">
                        {task.status}
                      </span>
                    </div>

                    {task.dueDate && (
                      <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                        <CalendarDays size={14} />
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(task)}
                      className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50"
                      aria-label="Edit task"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => handleDelete(task._id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      aria-label="Delete task"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      {/* Add/Edit Task Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">
                {editingTask ? 'Edit Task' : 'Create New Task'}
              </h3>

              <button
                onClick={resetForm}
                aria-label="Close form"
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">

              <input
                type="text"
                placeholder="Task title"
                required
                maxLength={100}
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
              />

              <textarea
                placeholder="Task description"
                maxLength={500}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
                rows="3"
              />

              <input
                type="text"
                placeholder="Category"
                maxLength={50}
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
                className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={form.priority}
                  onChange={(e) =>
                    setForm({ ...form, priority: e.target.value })
                  }
                  className="rounded-lg border p-3"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>

                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                  className="rounded-lg border p-3"
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-600">
                  Due date
                </label>

                <input
                  type="date"
                  value={form.dueDate}
                  onChange={(e) =>
                    setForm({ ...form, dueDate: e.target.value })
                  }
                  className="w-full rounded-lg border p-3"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={saving}
                  className="flex-1 rounded-lg border py-3"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                  {saving
                    ? 'Saving...'
                    : editingTask
                      ? 'Save Changes'
                      : 'Create Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
