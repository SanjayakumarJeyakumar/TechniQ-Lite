const Message = require('../models/Message');
const LearningRequest = require('../models/LearningRequest');
const User = require('../models/User');

exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, text } = req.body;
    const senderId = req.user._id;

    if (!text) {
      return res.status(400).json({ message: 'Message text is required' });
    }

    // Verify there is an accepted request between them
    const acceptedRequest = await LearningRequest.findOne({
      status: 'accepted',
      $or: [
        { sender: senderId, receiver: receiverId },
        { sender: receiverId, receiver: senderId }
      ]
    });

    if (!acceptedRequest) {
      return res.status(403).json({ message: 'You can only message users you have an accepted connection with' });
    }

    const message = await Message.create({
      sender: senderId,
      receiver: receiverId,
      text
    });

    res.status(201).json(message);
  } catch (error) {
    console.error("SendMessage Error:", error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const partnerId = req.params.chatPartnerId;
    const currentUserId = req.user._id;

    // Verify connection exists
    const acceptedRequest = await LearningRequest.findOne({
      status: 'accepted',
      $or: [
        { sender: currentUserId, receiver: partnerId },
        { sender: partnerId, receiver: currentUserId }
      ]
    });

    if (!acceptedRequest) {
      return res.status(403).json({ message: 'You can only view messages with accepted connections' });
    }

    const messages = await Message.find({
      $or: [
        { sender: currentUserId, receiver: partnerId },
        { sender: partnerId, receiver: currentUserId }
      ]
    }).sort('createdAt');

    res.json(messages);
  } catch (error) {
    console.error("GetMessages Error:", error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getConnections = async (req, res) => {
  try {
    const currentUserId = req.user._id;

    const acceptedRequests = await LearningRequest.find({
      status: 'accepted',
      $or: [{ sender: currentUserId }, { receiver: currentUserId }]
    }).populate('sender receiver', 'name university');

    // Extract unique partner users
    const connectionsMap = new Map();
    
    acceptedRequests.forEach(req => {
      const partner = req.sender._id.toString() === currentUserId.toString() 
        ? req.receiver 
        : req.sender;
        
      connectionsMap.set(partner._id.toString(), partner);
    });

    const connections = Array.from(connectionsMap.values());
    res.json(connections);
  } catch (error) {
    console.error("GetConnections Error:", error);
    res.status(500).json({ message: 'Server error' });
  }
};
