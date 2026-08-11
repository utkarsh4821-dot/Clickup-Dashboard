import axiosClient from './axiosClient';

export const clickupApi = {
  getTeams: async () => {
    const res = await axiosClient.get('/clickup/teams');
    return res.data;
  },

  getSpaces: async (teamId) => {
    const res = await axiosClient.get(`/clickup/spaces/${teamId}`);
    return res.data;
  },

  getFolders: async (spaceId) => {
    const res = await axiosClient.get(`/clickup/folders/${spaceId}`);
    return res.data;
  },

  getLists: async (spaceId) => {
    const res = await axiosClient.get(`/clickup/lists/${spaceId}`);
    return res.data;
  },

  getTasks: async (listId) => {
    const res = await axiosClient.get(`/clickup/tasks/${listId}`);
    return res.data;
  },

  createTask: async (listId, taskData) => {
    const res = await axiosClient.post(`/clickup/tasks/${listId}`, taskData);
    return res.data;
  },

  updateTask: async (taskId, taskData) => {
    const res = await axiosClient.put(`/clickup/tasks/${taskId}`, taskData);
    return res.data;
  },

  deleteTask: async (taskId) => {
    const res = await axiosClient.delete(`/clickup/tasks/${taskId}`);
    return res.data;
  },
};
