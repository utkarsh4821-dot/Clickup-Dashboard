const express = require('express');
const router = express.Router();
const {
  getTeams,
  getSpaces,
  getFolders,
  getLists,
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/clickup.controller');
const { protect } = require('../middleware/auth.middleware');

// All ClickUp routes are protected by auth middleware
router.use(protect);

router.get('/teams', getTeams);
router.get('/spaces/:teamId', getSpaces);
router.get('/folders/:spaceId', getFolders);
router.get('/lists/:spaceId', getLists);
router.get('/tasks/:listId', getTasks);
router.post('/tasks/:listId', createTask);
router.put('/tasks/:taskId', updateTask);
router.delete('/tasks/:taskId', deleteTask);

module.exports = router;
