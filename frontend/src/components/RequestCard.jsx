import React from 'react';
import axios from 'axios';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const RequestCard = ({ request, type, onUpdate }) => {
  const { user } = useContext(AuthContext);
  
  const handleAction = async (action) => {
    try {
      await axios.put(`http://localhost:5000/api/requests/${request._id}/${action}`, {}, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      onUpdate(); // refresh the list
    } catch (error) {
      alert(`Failed to ${action} request`);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted': return 'text-green-600 bg-green-50';
      case 'rejected': return 'text-red-600 bg-red-50';
      default: return 'text-yellow-600 bg-yellow-50';
    }
  };

  return (
    <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="font-medium">
            {type === 'received' ? request.sender.name : request.receiver.name}
          </h4>
          <p className="text-xs text-gray-500">
            {type === 'received' ? request.sender.university : request.receiver.university}
          </p>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${getStatusColor(request.status)}`}>
          {request.status}
        </span>
      </div>
      
      <div className="mb-4">
        <p className="text-sm text-gray-700"><span className="font-medium">Skill:</span> {request.skill}</p>
        <p className="text-sm text-gray-700 mt-1"><span className="font-medium">Message:</span> {request.message}</p>
      </div>

      {type === 'received' && request.status === 'pending' && (
        <div className="flex space-x-2 mt-4">
          <button 
            onClick={() => handleAction('accept')}
            className="flex-1 bg-green-600 text-white py-1.5 rounded text-sm hover:bg-green-700"
          >
            Accept
          </button>
          <button 
            onClick={() => handleAction('reject')}
            className="flex-1 bg-red-600 text-white py-1.5 rounded text-sm hover:bg-red-700"
          >
            Reject
          </button>
        </div>
      )}
    </div>
  );
};

export default RequestCard;
