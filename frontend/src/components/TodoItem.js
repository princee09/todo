import axios from 'axios'; 
 
export default function TodoItem({ todo, setTodos, todos }) { 
  const token = localStorage.getItem('token'); 
 
  // Toggle the completed status 
  async function toggleComplete() { 
    try { 
      const { data } = await axios.put( 
        `/api/todos/${todo._id}`, 
        { completed: !todo.completed }, 
        { headers: { Authorization: `Bearer ${token}` } } 
      ); 
       
      // Update the local state with the new data from the backend 
      setTodos(todos.map(t => t._id === todo._id ? data : t)); 
    } catch (err) { 
      console.error("Failed to update todo", err); 
    } 
  } 
 
  // Remove the todo 
  async function removeTodo(e) { 
    e.stopPropagation(); // Prevent triggering the toggle click 
    try { 
      await axios.delete(`/api/todos/${todo._id}`, { 
        headers: { Authorization: `Bearer ${token}` } 
      }); 
       
      // Remove the item from the local state 
      setTodos(todos.filter(t => t._id !== todo._id)); 
    } catch (err) { 
      console.error("Failed to delete todo", err); 
    } 
  } 
 
  return ( 
    <li className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"> 
      <span 
        className={`flex-1 cursor-pointer text-lg ${ 
          todo.completed ? "line-through text-gray-400" : "text-gray-800" 
        }`} 
        onClick={toggleComplete} 
      > 
        {todo.text} 
      </span> 
       
      <button 
        className="ml-4 text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded transition-colors" 
        onClick={removeTodo} 
        title="Delete task" 
      > 
        Delete 
      </button> 
    </li> 
  ); 
}