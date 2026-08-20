import React from 'react';
import axios from 'axios';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

const UserCard = ({ user }) => {
  const { user: currentUser } = useContext(AuthContext);
  const [requestSent, setRequestSent] = useState(false);
  const [message, setMessage] = useState('');

  const sendRequest = async () => {
    if (!message) return alert("Please enter a message");
    
    try {
      await axios.post('http://localhost:5000/api/requests', {
        receiverId: user._id,
        skill: user.skills[0] || "General Help",
        message
      }, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setRequestSent(true);
    } catch (error) {
      alert("Failed to send request");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold">{user.name}</h3>
      <p className="text-gray-600 text-sm">{user.university}</p>
      
      <div className="mt-4 flex flex-wrap gap-2">
        {user.skills.map((skill, index) => (
          <span key={index} className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-medium">
            {skill}
          </span>
        ))}
      </div>

      {!requestSent ? (
        <div className="mt-6 space-y-3">
          <input 
            type="text" 
            placeholder="What do you need help with?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button 
            onClick={sendRequest}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 text-sm transition-colors"
          >
            Request Help
          </button>
        </div>
      ) : (
        <div className="mt-6 text-sm text-green-600 bg-green-50 p-3 rounded text-center">
          Request sent successfully!
        </div>
      )}
    </div>
  );
};

export default UserCard;
