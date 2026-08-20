import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import UserCard from '../components/UserCard';
import { Search as SearchIcon } from 'lucide-react';

const Search = () => {
  const { user } = useContext(AuthContext);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const searchUsers = async (searchQuery = '') => {
    try {
      const { data } = await axios.get(`http://localhost:5000/api/users/search?skill=${searchQuery}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setResults(data);
    } catch (error) {
      console.error("Search failed", error);
    }
  };

  useEffect(() => {
    searchUsers(); // load all initially
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    searchUsers(query);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Find students to learn from</h2>
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input 
              type="text" 
              placeholder="Search by skill (e.g., React, Python)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium">
            Search
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.length > 0 ? (
          results.map(student => (
            <UserCard key={student._id} user={student} />
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center py-8">No students found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default Search;
