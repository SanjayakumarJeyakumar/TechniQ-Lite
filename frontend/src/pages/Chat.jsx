import React, { useState, useEffect, useContext, useRef } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Chat = () => {
  const { user } = useContext(AuthContext);
  const [connections, setConnections] = useState([]);
  const [activePartner, setActivePartner] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  // Fetch connections on mount
  useEffect(() => {
    const fetchConnections = async () => {
      try {
        const { data } = await axios.get('/api/messages/connections', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setConnections(data);
      } catch (error) {
        console.error("Failed to fetch connections", error);
      }
    };
    fetchConnections();
  }, []);

  // Fetch messages when activePartner changes, and poll every 5 seconds
  useEffect(() => {
    let interval;
    const fetchMessages = async () => {
      if (!activePartner) return;
      try {
        const { data } = await axios.get(`/api/messages/${activePartner._id}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessages(data);
      } catch (error) {
        console.error("Failed to fetch messages", error);
      }
    };

    if (activePartner) {
      fetchMessages();
      interval = setInterval(fetchMessages, 5000);
    }
    
    return () => clearInterval(interval);
  }, [activePartner]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activePartner) return;
    
    try {
      const { data } = await axios.post('/api/messages', {
        receiverId: activePartner._id,
        text: newMessage
      }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setMessages([...messages, data]);
      setNewMessage('');
    } catch (error) {
      console.error("Failed to send message", error);
    }
  };

  return (
    <div className="flex h-[80vh] border rounded-lg bg-white shadow-sm overflow-hidden">
      {/* Sidebar / Connections */}
      <div className="w-1/3 border-r bg-gray-50 flex flex-col">
        <div className="p-4 border-b bg-white">
          <h2 className="font-semibold text-gray-800">Connections</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {connections.length > 0 ? (
            connections.map(partner => (
              <div 
                key={partner._id} 
                onClick={() => setActivePartner(partner)}
                className={`p-4 border-b cursor-pointer transition-colors ${
                  activePartner?._id === partner._id ? 'bg-blue-50 border-l-4 border-l-blue-600' : 'hover:bg-gray-100 border-l-4 border-l-transparent'
                }`}
              >
                <p className="font-medium">{partner.name}</p>
                <p className="text-xs text-gray-500">{partner.university}</p>
              </div>
            ))
          ) : (
            <p className="p-4 text-sm text-gray-500 text-center mt-4">
              You don't have any accepted connections yet.
            </p>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {activePartner ? (
          <>
            <div className="p-4 border-b shadow-sm z-10 flex items-center">
              <h3 className="font-semibold">{activePartner.name}</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.length > 0 ? (
                messages.map(msg => {
                  const isMe = msg.sender === user._id;
                  return (
                    <div key={msg._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] rounded-lg px-4 py-2 ${
                        isMe ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white border text-gray-800 rounded-bl-none'
                      }`}>
                        <p>{msg.text}</p>
                        <p className={`text-[10px] mt-1 ${isMe ? 'text-blue-100' : 'text-gray-400'}`}>
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  No messages yet. Say hi!
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            <form onSubmit={handleSendMessage} className="p-4 border-t bg-white flex gap-2">
              <input 
                type="text" 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <button 
                type="submit" 
                disabled={!newMessage.trim()}
                className="bg-blue-600 text-white px-6 rounded-full hover:bg-blue-700 disabled:opacity-50 transition-colors font-medium"
              >
                Send
              </button>
            </form>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-400">
            <svg className="w-16 h-16 mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
            <p>Select a connection to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;
