const LearningRequest = require('../models/LearningRequest');

exports.createRequest = async (req, res) => {
  try {
    const { receiverId, skill, message } = req.body;
    
    if (req.user._id.toString() === receiverId) {
       return res.status(400).json({ message: 'You cannot send a request to yourself' });
    }

    const newRequest = await LearningRequest.create({
      sender: req.user._id,
      receiver: receiverId,
      skill,
      message,
    });

    res.status(201).json(newRequest);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getSentRequests = async (req, res) => {
  try {
    const requests = await LearningRequest.find({ sender: req.user._id }).populate('receiver', 'name university');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getReceivedRequests = async (req, res) => {
  try {
    const requests = await LearningRequest.find({ receiver: req.user._id }).populate('sender', 'name university');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.acceptRequest = async (req, res) => {
  try {
    const request = await LearningRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.receiver.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    request.status = 'accepted';
    await request.save();

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.rejectRequest = async (req, res) => {
  try {
    const request = await LearningRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.receiver.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    request.status = 'rejected';
    await request.save();

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
