import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!form.email) newErrors.email = 'Email kiritilishi shart';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = "Email formati noto'g'ri";
    if (!form.password) newErrors.password = 'Parol kiritilishi shart';
    else if (form.password.length < 6) newErrors.password = "Parol kamida 6 belgidan iborat bo'lishi kerak";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Tizimga kirishda xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md space-y-4"
      >
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Tizimga kirish</h1>

        {serverError && (
          <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/30 p-2 rounded">
            {serverError}
          </p>
        )}

        <div>
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-transparent dark:text-white"
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Parol</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-transparent dark:text-white"
          />
          {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 bg-blue-500 hover:bg-blue-600 disabled:opacity-60 text-white rounded-md"
        >
          {loading ? 'Yuklanmoqda...' : 'Kirish'}
        </button>

        <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
          Akkountingiz yo'qmi?{' '}
          <Link to="/register" className="text-blue-500 hover:underline">
            Ro'yxatdan o'ting
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
