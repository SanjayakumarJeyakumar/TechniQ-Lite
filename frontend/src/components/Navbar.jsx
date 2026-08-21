import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold text-blue-600">TechnIQ Lite</Link>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/search" className="text-gray-600 hover:text-blue-600">Search</Link>
                <Link to="/requests" className="text-gray-600 hover:text-blue-600">Requests</Link>
                <Link to="/chat" className="text-gray-600 hover:text-blue-600">Chat</Link>
                <Link to="/profile" className="text-gray-600 hover:text-blue-600">Profile</Link>
                <button 
                  onClick={logout}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-blue-600">Login</Link>
                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
