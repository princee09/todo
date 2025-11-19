import { useState, useEffect } from 'react';
import TodoItem from './TodoItem';
import axios from 'axios';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  
  // Get the token to authenticate requests
  const token = localStorage.getItem('token');

  // Fetch todos when the component loads
  useEffect(() => {
    async function fetchTodos() {
      try {
        const { data } = await axios.get('/api/todos', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setTodos(data);
      } catch (err) {
        console.error("Failed to fetch todos", err);
      }
    }
    if (token) fetchTodos();
  }, [token]);

  // Handle adding a new todo
  async function addTodo(e) {
    e.preventDefault();
    if (!text.trim()) return; // Prevent empty todos

    try {
      const { data } = await axios.post('/api/todos', { text }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Add the new todo to the top of the list
      setTodos([data, ...todos]);
      setText(''); // Clear input
    } catch (err) {
      console.error("Failed to add todo", err);
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">My Tasks</h1>
      
      {/* Add Todo Form */}
      <form onSubmit={addTodo} className="flex gap-3 mb-8 shadow-sm p-4 bg-white rounded-lg">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          required
          className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
          placeholder="What needs to be done?"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-700 transition-colors"
        >
          Add
        </button>
      </form>

      {/* Todo List */}
      <ul className="space-y-3">
        {todos.length === 0 ? (
          <p className="text-center text-gray-500">No tasks yet. Add one above!</p>
        ) : (
          todos.map(todo => (
            <TodoItem
              key={todo._id}
              todo={todo}
              setTodos={setTodos}
              todos={todos}
            />
          ))
        )}
      </ul>
    </div>
  );
}