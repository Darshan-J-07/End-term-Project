import { subscribeToEntries } from '../services/journalService';
import { useUserCollection } from './useUserCollection';

export const useJournalEntries = (userId) => useUserCollection(userId, subscribeToEntries);
