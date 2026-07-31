const express = require('express');
const router = express.Router();
const {
  getAllFriends,
  filterFriends,
  getRequestInfo,
  getFriendById,
  addFriend,
  updateFriend
} = require('../controllers/friendController');

router.get('/filter', filterFriends);
router.get('/info', getRequestInfo);

router.get('/:id', getFriendById);
router.get('/', getAllFriends);
router.post('/', addFriend);
router.put('/:id', updateFriend);

module.exports = router;