import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [profile, setProfile] = useState({});
  const [university, setUniversity] = useState('');
  const [skills, setSkills] = useState('');
  const [canTeach, setCanTeach] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/users/profile', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setProfile(data);
        setUniversity(data.university || '');
        setSkills(data.skills ? data.skills.join(', ') : '');
        setCanTeach(data.canTeach || false);
      } catch (error) {
        console.error("Failed to fetch profile");
      }
    };
    fetchProfile();
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put('http://localhost:5000/api/users/profile', {
        university,
        skills: skills.split(',').map(s => s.trim()).filter(s => s),
        canTeach
      }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setProfile(data);
      alert("Profile updated successfully!");
    } catch (error) {
      alert("Failed to update profile");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-sm border">
      <h2 className="text-2xl font-bold mb-6">Your Profile</h2>
      
      <div className="mb-6 pb-6 border-b">
        <p className="text-lg"><span className="font-semibold">Name:</span> {profile.name}</p>
        <p className="text-lg text-gray-600"><span className="font-semibold">Email:</span> {profile.email}</p>
      </div>

      <form onSubmit={handleUpdate} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">University</label>
          <input 
            type="text" 
            value={university}
            onChange={(e) => setUniversity(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., Stanford University"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Skills (comma separated)</label>
          <input 
            type="text" 
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., React, Python, Calculus"
          />
        </div>

        <div className="flex items-center">
          <input 
            type="checkbox" 
            id="canTeach"
            checked={canTeach}
            onChange={(e) => setCanTeach(e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="canTeach" className="ml-2 block text-sm text-gray-900">
            I am available to teach others
          </label>
        </div>

        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default Profile;
