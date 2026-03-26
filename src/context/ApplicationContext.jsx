import { createContext, useState, useCallback, useEffect } from 'react';
import { toast } from 'react-toastify';
import { MOCK_APPLICATIONS } from '../utils/constants';
import { generateId } from '../utils/helpers';
import useLocalStorage from '../hooks/useLocalStorage';
import { fetchMockJobs } from '../services/api';

// Create the context
export const ApplicationContext = createContext(null);

/**
 * ApplicationProvider - Wraps the app and provides global state
 * for all job applications. Persists to localStorage.
 */
export const ApplicationProvider = ({ children }) => {
  const [applications, setApplications] = useLocalStorage(
    'job_tracker_applications',
    [] // Start with empty if nothing in localStorage
  );
  const [loading, setLoading] = useState(false);

  // Seed data if empty
  useEffect(() => {
    const seedData = async () => {
      if (applications.length === 0) {
        setLoading(true);
        try {
          // Try to fetch from API first
          const mockJobs = await fetchMockJobs();
          setApplications(mockJobs);
        } catch (error) {
          // Fallback to static mock data if API fails
          setApplications(MOCK_APPLICATIONS);
        } finally {
          setLoading(false);
        }
      }
    };
    seedData();
  }, []);

  /**
   * Add a new application
   */
  const addApplication = useCallback(
    (data) => {
      const newApp = {
        ...data,
        id: generateId(),
        bookmarked: false,
        salary: Number(data.salary) || 0,
      };
      setApplications((prev) => [newApp, ...prev]);
      toast.success('✅ Application added successfully!');
      return newApp;
    },
    [setApplications]
  );

  /**
   * Update an existing application by ID
   */
  const updateApplication = useCallback(
    (id, data) => {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === id
            ? { ...app, ...data, id, salary: Number(data.salary) || 0 }
            : app
        )
      );
      toast.success('✏️ Application updated successfully!');
    },
    [setApplications]
  );

  /**
   * Delete an application by ID
   */
  const deleteApplication = useCallback(
    (id) => {
      setApplications((prev) => prev.filter((app) => app.id !== id));
      toast.error('🗑️ Application deleted.');
    },
    [setApplications]
  );

  /**
   * Toggle bookmark status for an application
   */
  const toggleBookmark = useCallback(
    (id) => {
      setApplications((prev) =>
        prev.map((app) => {
          if (app.id === id) {
            const updated = { ...app, bookmarked: !app.bookmarked };
            toast.info(
              updated.bookmarked ? '🔖 Bookmarked!' : '🔖 Bookmark removed.'
            );
            return updated;
          }
          return app;
        })
      );
    },
    [setApplications]
  );

  /**
   * Get a single application by ID
   */
  const getApplicationById = useCallback(
    (id) => applications.find((app) => app.id === id) || null,
    [applications]
  );

  const value = {
    applications,
    loading,
    setLoading,
    addApplication,
    updateApplication,
    deleteApplication,
    toggleBookmark,
    getApplicationById,
  };

  return (
    <ApplicationContext.Provider value={value}>
      {children}
    </ApplicationContext.Provider>
  );
};
