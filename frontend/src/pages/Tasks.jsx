import React, { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import Loader from '../components/Loader';

const emptyForm = { title: '', description: '', status: 'todo', priority: 'medium' };

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get(`/tasks?page=${page}&limit=6`);
      setTasks(data.data);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.response?.data?.message || 'Vazifalarni yuklashda xatolik');
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    setSubmitting(true);
    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, form);
      } else {
        await api.post('/tasks', form);
      }
      resetForm();
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Saqlashda xatolik yuz berdi');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (task) => {
    setForm({
      title: task.title,
      description: task.description || '',
      status: task.status,
      priority: task.priority,
    });
    setEditingId(task._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Rostdan ham o'chirmoqchimisiz?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "O'chirishda xatolik yuz berdi");
    }
  };

  const statusColor = {
    todo: 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    'in-progress': 'bg-yellow-200 text-yellow-800 dark:bg-yellow-800/40 dark:text-yellow-300',
    done: 'bg-green-200 text-green-800 dark:bg-green-800/40 dark:text-green-300',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Vazifalar</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow mb-8 space-y-3"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            name="title"
            placeholder="Sarlavha"
            value={form.title}
            onChange={handleChange}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-transparent dark:text-white"
          />
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-transparent dark:text-white"
          >
            <option value="todo">Bajarilmagan</option>
            <option value="in-progress">Jarayonda</option>
            <option value="done">Bajarildi</option>
          </select>
        </div>
        <textarea
          name="description"
          placeholder="Tavsif"
          value={form.description}
          onChange={handleChange}
          rows={2}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-transparent dark:text-white"
        />
        <div className="flex items-center gap-3">
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-transparent dark:text-white"
          >
            <option value="low">Past</option>
            <option value="medium">O'rta</option>
            <option value="high">Yuqori</option>
          </select>
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:opacity-60 text-white rounded-md"
          >
            {submitting ? 'Saqlanmoqda...' : editingId ? 'Yangilash' : "Qo'shish"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:text-white"
            >
              Bekor qilish
            </button>
          )}
        </div>
      </form>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      {loading ? (
        <Loader />
      ) : tasks.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Vazifalar topilmadi</p>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="flex items-start justify-between bg-white dark:bg-gray-800 p-4 rounded-lg shadow"
            >
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">{task.title}</h3>
                {task.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400">{task.description}</p>
                )}
                <span className={`inline-block mt-2 text-xs px-2 py-0.5 rounded-full ${statusColor[task.status]}`}>
                  {task.status}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(task)}
                  className="text-sm px-3 py-1 rounded-md border border-gray-300 dark:border-gray-600 dark:text-white"
                >
                  Tahrirlash
                </button>
                <button
                  onClick={() => handleDelete(task._id)}
                  className="text-sm px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600"
                >
                  O'chirish
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`px-3 py-1 rounded-md text-sm ${
                p === page
                  ? 'bg-blue-500 text-white'
                  : 'border border-gray-300 dark:border-gray-600 dark:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Tasks;
