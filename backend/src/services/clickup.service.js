const axios = require('axios');
const env = require('../config/env');
const logger = require('../utils/logger');

// Create axios instance configured with ClickUp API key from process.env
const getClickUpClient = () => {
  const apiKey = env.clickupApiKey;
  return axios.create({
    baseURL: 'https://api.clickup.com/api/v2',
    headers: {
      Authorization: apiKey,
      'Content-Type': 'application/json',
    },
    timeout: 10000,
  });
};

const isMockMode = () => {
  const key = env.clickupApiKey;
  return !key || key.includes('replace_with') || key === 'placeholder';
};

// Mock data generator for testing before setting up a live ClickUp API Key
const mockData = {
  teams: [
    { id: '101', name: 'Demo Workspace', members: [{ user: { id: 1, username: 'Admin' } }] }
  ],
  spaces: [
    { id: 'sp_1', name: 'Engineering Space', team_id: '101' },
    { id: 'sp_2', name: 'Marketing & Design', team_id: '101' }
  ],
  lists: [
    { id: 'lst_1', name: 'Sprint Backlog', space_id: 'sp_1', task_count: 3 },
    { id: 'lst_2', name: 'Bug Triage', space_id: 'sp_1', task_count: 2 },
    { id: 'lst_3', name: 'Campaign Launch', space_id: 'sp_2', task_count: 1 }
  ],
  tasks: [
    {
      id: 'tsk_101',
      name: 'Implement OAuth Authentication',
      description: 'Set up JWT and session handling in backend proxy',
      status: { status: 'in progress', color: '#38bdf8' },
      priority: { priority: 'high', color: '#f59e0b' },
      date_created: String(Date.now() - 86400000),
      creator: { username: 'Admin User', email: 'admin@example.com' },
      tags: [{ name: 'backend' }, { name: 'security' }]
    },
    {
      id: 'tsk_102',
      name: 'Design Frontend Dashboard UI',
      description: 'Build React components with dark theme glassmorphism',
      status: { status: 'complete', color: '#22c55e' },
      priority: { priority: 'urgent', color: '#ef4444' },
      date_created: String(Date.now() - 172800000),
      creator: { username: 'Admin User', email: 'admin@example.com' },
      tags: [{ name: 'frontend' }, { name: 'ui/ux' }]
    },
    {
      id: 'tsk_103',
      name: 'Write API Documentation & Unit Tests',
      description: 'Add README and verification steps for ClickUp routes',
      status: { status: 'to do', color: '#94a3b8' },
      priority: { priority: 'normal', color: '#3b82f6' },
      date_created: String(Date.now() - 43200000),
      creator: { username: 'Admin User', email: 'admin@example.com' },
      tags: [{ name: 'docs' }]
    }
  ]
};

const clickupService = {
  // GET /team
  getTeams: async () => {
    if (isMockMode()) {
      logger.info('CLICKUP_API_KEY is not set. Returning mock ClickUp teams.');
      return { teams: mockData.teams };
    }
    const client = getClickUpClient();
    const res = await client.get('/team');
    return res.data;
  },

  // GET /team/{team_id}/space
  getSpaces: async (teamId) => {
    if (isMockMode()) {
      logger.info(`Returning mock ClickUp spaces for team ${teamId}.`);
      return { spaces: mockData.spaces };
    }
    const client = getClickUpClient();
    const res = await client.get(`/team/${teamId}/space`);
    return res.data;
  },

  // GET /space/{space_id}/folder
  getFolders: async (spaceId) => {
    if (isMockMode()) {
      return { folders: [] };
    }
    const client = getClickUpClient();
    const res = await client.get(`/space/${spaceId}/folder`);
    return res.data;
  },

  // GET /space/{space_id}/list (folderless lists)
  getLists: async (spaceId) => {
    if (isMockMode()) {
      logger.info(`Returning mock ClickUp lists for space ${spaceId}.`);
      const filtered = mockData.lists.filter(l => l.space_id === spaceId);
      return { lists: filtered.length ? filtered : mockData.lists };
    }
    const client = getClickUpClient();
    const res = await client.get(`/space/${spaceId}/list`);
    return res.data;
  },

  // GET /list/{list_id}/task
  getTasks: async (listId) => {
    if (isMockMode()) {
      logger.info(`Returning mock ClickUp tasks for list ${listId}.`);
      return { tasks: mockData.tasks };
    }
    const client = getClickUpClient();
    const res = await client.get(`/list/${listId}/task`);
    return res.data;
  },

  // POST /list/{list_id}/task
  createTask: async (listId, taskData) => {
    if (isMockMode()) {
      logger.info(`Creating mock task in list ${listId}.`);
      const newTask = {
        id: 'tsk_' + Date.now(),
        name: taskData.name || 'New Task',
        description: taskData.description || '',
        status: { status: taskData.status || 'to do', color: '#94a3b8' },
        priority: { priority: taskData.priority || 'normal', color: '#3b82f6' },
        date_created: String(Date.now()),
        creator: { username: 'Admin User', email: 'admin@example.com' },
        tags: taskData.tags ? taskData.tags.map(t => typeof t === 'string' ? { name: t } : t) : []
      };
      mockData.tasks.unshift(newTask);
      return newTask;
    }
    const client = getClickUpClient();
    const res = await client.post(`/list/${listId}/task`, taskData);
    return res.data;
  },

  // PUT /task/{task_id}
  updateTask: async (taskId, taskData) => {
    if (isMockMode()) {
      logger.info(`Updating mock task ${taskId}.`);
      const idx = mockData.tasks.findIndex(t => t.id === taskId);
      if (idx !== -1) {
        if (taskData.name) mockData.tasks[idx].name = taskData.name;
        if (taskData.description !== undefined) mockData.tasks[idx].description = taskData.description;
        if (taskData.status) mockData.tasks[idx].status = { status: taskData.status, color: '#38bdf8' };
        if (taskData.priority) mockData.tasks[idx].priority = { priority: taskData.priority, color: '#f59e0b' };
        return mockData.tasks[idx];
      }
      return { id: taskId, ...taskData };
    }
    const client = getClickUpClient();
    const res = await client.put(`/task/${taskId}`, taskData);
    return res.data;
  },

  // DELETE /task/{task_id}
  deleteTask: async (taskId) => {
    if (isMockMode()) {
      logger.info(`Deleting mock task ${taskId}.`);
      mockData.tasks = mockData.tasks.filter(t => t.id !== taskId);
      return { success: true, id: taskId };
    }
    const client = getClickUpClient();
    const res = await client.delete(`/task/${taskId}`);
    return res.data;
  }
};

module.exports = clickupService;
