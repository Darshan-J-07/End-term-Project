import { subscribeToDeadlines } from '../services/deadlineService';
import { useUserCollection } from './useUserCollection';

export const useDeadlines = (userId) => useUserCollection(userId, subscribeToDeadlines);
