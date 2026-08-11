const clickupService = require('../services/clickup.service');

// GET /api/clickup/teams
const getTeams = async (req, res, next) => {
  try {
    const data = await clickupService.getTeams();
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// GET /api/clickup/spaces/:teamId
const getSpaces = async (req, res, next) => {
  try {
    const { teamId } = req.params;
    const data = await clickupService.getSpaces(teamId);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// GET /api/clickup/folders/:spaceId
const getFolders = async (req, res, next) => {
  try {
    const { spaceId } = req.params;
    const data = await clickupService.getFolders(spaceId);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// GET /api/clickup/lists/:spaceId
const getLists = async (req, res, next) => {
  try {
    const { spaceId } = req.params;
    const data = await clickupService.getLists(spaceId);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// GET /api/clickup/tasks/:listId
const getTasks = async (req, res, next) => {
  try {
    const { listId } = req.params;
    const data = await clickupService.getTasks(listId);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// POST /api/clickup/tasks/:listId
const createTask = async (req, res, next) => {
  try {
    const { listId } = req.params;
    const taskData = req.body;
    if (!taskData.name) {
      return res.status(400).json({ success: false, message: 'Task name is required' });
    }
    const data = await clickupService.createTask(listId, taskData);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// PUT /api/clickup/tasks/:taskId
const updateTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const taskData = req.body;
    const data = await clickupService.updateTask(taskId, taskData);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/clickup/tasks/:taskId
const deleteTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const data = await clickupService.deleteTask(taskId);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getTeams,
  getSpaces,
  getFolders,
  getLists,
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
