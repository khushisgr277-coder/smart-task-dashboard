import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import './App.css';
import Header from './components/Header';
import DashboardSummary from './components/DashboardSummary';
import TaskForm from './components/TaskForm';
import FilterPanel from './components/FilterPanel';
import KanbanBoard from './components/KanbanBoard';
import Modal from './components/Modal';
import Toast from './components/Toast';
import { loadTasks, saveTasks, generateId } from './utils/localStorage';

function App() {
  // ===== STATE =====
  const [tasks, setTasks] = useState(() => loadTasks());
  const [editingTask, setEditingTask] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toast, setToast] = useState(null);
  const isInitialized = useRef(false);

  // ===== TOAST =====
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // ===== LOCALSTORAGE SYNC =====
  useEffect(() => {
    if (!isInitialized.current) {
      isInitialized.current = true;
      return;
    }
    saveTasks(tasks);
  }, [tasks]);

  // ===== TASK OPERATIONS =====
  const handleAddTask = useCallback((taskData) => {
    const newTask = {
      id: generateId(),
      title: taskData.title,
      description: taskData.description,
      priority: taskData.priority,
      dueDate: taskData.dueDate || null,
      status: 'todo',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
    showToast(`Task "${newTask.title}" created!`);
  }, [showToast]);

  const handleUpdateTask = useCallback((taskData) => {
    if (!editingTask) return;
    const taskId = editingTask.id;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? { ...t, ...taskData, updatedAt: new Date().toISOString() }
          : t
      )
    );
    setEditingTask(null);
    showToast(`Task "${taskData.title}" updated!`);
  }, [editingTask, showToast]);

  const handleDeleteTask = useCallback((taskId) => {
    const taskToDelete = tasks.find((t) => t.id === taskId);
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    setDeleteConfirm(null);
    if (taskToDelete) showToast(`Task "${taskToDelete.title}" deleted`, 'error');
  }, [tasks, showToast]);

  const handleStatusChange = useCallback((taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? { ...t, status: newStatus, updatedAt: new Date().toISOString() }
          : t
      )
    );
  }, []);

  const handleEditTask = useCallback((task) => {
    setEditingTask(task);
    // Scroll to form
    window.scrollTo({ top: 200, behavior: 'smooth' });
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingTask(null);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setFilterStatus('all');
    setFilterPriority('all');
    setSortBy('dueDate');
  }, []);

  const hasActiveFilters = useMemo(() => {
    return searchQuery.trim() !== '' || filterStatus !== 'all' || filterPriority !== 'all';
  }, [searchQuery, filterStatus, filterPriority]);

  // ===== FILTERED & SORTED TASKS =====
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Search (case-insensitive, title + description)
    const query = searchQuery.trim().toLowerCase();
    if (query.length > 0) {
      result = result.filter((t) => {
        const titleMatch = (t.title || '').toLowerCase().includes(query);
        const descMatch = (t.description || '').toLowerCase().includes(query);
        return titleMatch || descMatch;
      });
    }

    // Status filter
    if (filterStatus !== 'all') {
      result = result.filter((t) => t.status === filterStatus);
    }

    // Priority filter
    if (filterPriority !== 'all') {
      result = result.filter((t) => t.priority === filterPriority);
    }

    // Sort
    const priorityWeight = { high: 1, medium: 2, low: 3 };
    result.sort((a, b) => {
      switch (sortBy) {
        case 'dueDate': {
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        }
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'priority':
          return (priorityWeight[a.priority] || 99) - (priorityWeight[b.priority] || 99);
        default:
          return 0;
      }
    });

    return result;
  }, [tasks, searchQuery, filterStatus, filterPriority, sortBy]);

  // ===== GROUP TASKS BY STATUS for Kanban =====
  const groupedTasks = useMemo(() => {
    return {
      todo: filteredTasks.filter((t) => t.status === 'todo'),
      inprogress: filteredTasks.filter((t) => t.status === 'inprogress'),
      completed: filteredTasks.filter((t) => t.status === 'completed'),
    };
  }, [filteredTasks]);

  // ===== STATS (always from FULL task list) =====
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const pending = total - completed;
    return { total, completed, pending };
  }, [tasks]);

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        {/* Summary Bar */}
        <DashboardSummary stats={stats} />

        {/* Form + Filters side by side */}
        <div className="middle-section">
          <TaskForm
            onSubmit={editingTask ? handleUpdateTask : handleAddTask}
            onCancel={handleCancelEdit}
            initialData={editingTask}
          />
          <FilterPanel
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            filterPriority={filterPriority}
            setFilterPriority={setFilterPriority}
            sortBy={sortBy}
            setSortBy={setSortBy}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            totalFiltered={filteredTasks.length}
            totalTasks={tasks.length}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={handleClearFilters}
          />
        </div>

        {/* Kanban Board */}
        <KanbanBoard
          groupedTasks={groupedTasks}
          onStatusChange={handleStatusChange}
          onEdit={handleEditTask}
          onDelete={(task) => setDeleteConfirm(task)}
        />
      </main>

      {/* Delete Modal */}
      {deleteConfirm && (
        <Modal onClose={() => setDeleteConfirm(null)}>
          <div className="delete-confirm">
            <div className="delete-confirm-icon">⚠️</div>
            <h3>Delete Task</h3>
            <p>Are you sure you want to delete <strong>"{deleteConfirm.title}"</strong>?</p>
            <div className="delete-confirm-actions">
              <button className="btn btn-outline" onClick={() => setDeleteConfirm(null)} id="cancel-delete-btn">Cancel</button>
              <button className="btn btn-danger" onClick={() => handleDeleteTask(deleteConfirm.id)} id="confirm-delete-btn">Delete</button>
            </div>
          </div>
        </Modal>
      )}

      {/* Toast */}
      {toast && <Toast message={toast.message} type={toast.type} key={toast.id} />}
    </div>
  );
}

export default App;
