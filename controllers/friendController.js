const friends = require('../models/friends');

// Get all friends
const getAllFriends = (req, res) => {
  res.json(friends);
};

// Filter friends by gender and/or letter
const filterFriends = (req, res) => {
  const { gender, letter } = req.query;
  
  let filtered = friends;
  
  // Filter by gender (case-insensitive)
  if (gender) {
    filtered = filtered.filter(f => f.gender.toLowerCase() === gender.toLowerCase());
  }
  
  // Filter by starting letter (case-insensitive)
  if (letter) {
    filtered = filtered.filter(f => f.name.toLowerCase().startsWith(letter.toLowerCase()));
  }
  
  if (filtered.length === 0) {
    return res.status(404).json({ message: 'No friends found' });
  }
  
  res.json(filtered);
};

// Get request info (only 3 headers)
const getRequestInfo = (req, res) => {
  res.json({
    'user-agent': req.headers['user-agent'] || null,
    'content-type': req.headers['content-type'] || null,
    'accept': req.headers['accept'] || null
  });
};

// Get friend by ID
const getFriendById = (req, res) => {
  const id = Number(req.params.id);
  const friend = friends.find(f => f.id === id);
  
  if (!friend) {
    return res.status(404).json({ message: 'Friend not found' });
  }
  
  res.json(friend);
};

// Add a new friend
const addFriend = (req, res) => {
  const { name, gender } = req.body;
  
  // Validate
  if (!name || !gender) {
    return res.status(400).json({ message: 'Name and gender are required' });
  }
  
  // Generate new ID
  const newId = Math.max(...friends.map(f => f.id)) + 1;
  
  const newFriend = { id: newId, name, gender };
  friends.push(newFriend);
  
  res.status(201).json(newFriend);
};

// Update a friend
const updateFriend = (req, res) => {
  const id = Number(req.params.id);
  const { name, gender } = req.body;
  
  const friendIndex = friends.findIndex(f => f.id === id);
  
  if (friendIndex === -1) {
    return res.status(404).json({ message: 'Friend not found' });
  }
  
  if (name) friends[friendIndex].name = name;
  if (gender) friends[friendIndex].gender = gender;
  
  res.json(friends[friendIndex]);
};

module.exports = {
  getAllFriends,
  filterFriends,
  getRequestInfo,
  getFriendById,
  addFriend,
  updateFriend
};