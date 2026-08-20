import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import RequestCard from '../components/RequestCard';

const Requests = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('received');
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    try {
      const endpoint = activeTab === 'received' ? 'received' : 'sent';
      const { data } = await axios.get(`http://localhost:5000/api/requests/${endpoint}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setRequests(data);
    } catch (error) {
      console.error("Failed to fetch requests");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, [activeTab]);

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Learning Requests</h2>
      
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-6">
        <button
          onClick={() => setActiveTab('received')}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'received' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Received Requests
        </button>
        <button
          onClick={() => setActiveTab('sent')}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'sent' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Sent Requests
        </button>
      </div>

      <div className="space-y-4">
        {requests.length > 0 ? (
          requests.map(req => (
            <RequestCard 
              key={req._id} 
              request={req} 
              type={activeTab} 
              onUpdate={fetchRequests} 
            />
          ))
        ) : (
          <p className="text-gray-500 text-center py-8 bg-white border border-dashed rounded-lg">
            No {activeTab} requests found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Requests;
