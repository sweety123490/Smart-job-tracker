import { useContext } from 'react';
import { ApplicationContext } from '../context/ApplicationContext';

/**
 * useApplications - Custom hook to consume ApplicationContext
 * Provides all CRUD operations and state for job applications
 */
const useApplications = () => {
  const context = useContext(ApplicationContext);
  if (!context) {
    throw new Error('useApplications must be used within an ApplicationProvider');
  }
  return context;
};

export default useApplications;
