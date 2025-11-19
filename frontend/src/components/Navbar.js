import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  function handleLogout() {
    // 1. Remove the token from local storage
    localStorage.removeItem('token');
    // 2. Set the user state in App.js to null
    setUser(null);
    // 3. Redirect to the login page
    navigate('/login');
  }

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl hover:text-blue-200">
          Todo App
        </Link>
        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-gray-200">Hello, {user.username}!</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-4">
              <Link to="/login" className="hover:text-blue-200">Login</Link>
              <Link to="/register" className="hover:text-blue-200">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}