import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AuthForm({ type, setUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const endpoint = type === 'login' ? '/api/auth/login' : '/api/auth/register';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    
    try {
      // Send request to backend
      const { data } = await axios.post(endpoint, { username, password });
      
      // Save token to localStorage
      localStorage.setItem('token', data.token);
      
      // Update global user state
      setUser(data.user);
      
      // Redirect to home page
      navigate("/");
    } catch (err) {
      // Display error message from backend or generic error
      setError(err.response?.data?.message || "Something went wrong");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        {type === 'login' ? 'Login' : 'Register'}
      </h2>
      
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">Username</label>
        <input
          type="text"
          className="block w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-blue-500"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
          minLength={3}
        />
      </div>

      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
        <input
          type="password"
          className="block w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-blue-500"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          minLength={6}
        />
      </div>

      {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition duration-200"
      >
        {type === 'login' ? 'Login' : 'Register'}
      </button>
    </form>
  );
}