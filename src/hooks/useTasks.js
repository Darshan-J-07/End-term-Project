import { subscribeToTasks } from '../services/taskService';
import { useUserCollection } from './useUserCollection';

export const useTasks = (userId) => useUserCollection(userId, subscribeToTasks);
