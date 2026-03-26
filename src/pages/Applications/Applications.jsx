import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdAdd, MdFilterList, MdSort } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import useApplications from '../../hooks/useApplications';
import useDebounce from '../../hooks/useDebounce';
import JobCard from '../../components/JobCard/JobCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filters from '../../components/Filters/Filters';
import EmptyState from '../../components/EmptyState/EmptyState';
import { PIPELINE_TABS, SORT_OPTIONS } from '../../utils/constants';
import { filterAndSortApplications } from '../../utils/helpers';
import './Applications.css';

const Applications = () => {
  const { applications, deleteApplication, toggleBookmark } = useApplications();
  const navigate = useNavigate();

  // Search and Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  const [activeTab, setActiveTab] = useState('All');
  const [sortBy, setSortBy] = useState('appliedDate_desc');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    status: '',
    platform: '',
    locationType: '',
    bookmarked: false,
  });

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      status: '',
      platform: '',
      locationType: '',
      bookmarked: false,
    });
    setSearchTerm('');
  };

  const filteredApplications = useMemo(() => {
    const combinedFilters = { 
      ...filters, 
      status: activeTab === 'All' ? filters.status : activeTab 
    };
    return filterAndSortApplications(applications, combinedFilters, sortBy, debouncedSearch);
  }, [applications, filters, activeTab, sortBy, debouncedSearch]);

  return (
    <div className="applications-page">
      <header className="page-header">
        <div className="header-top">
          <div>
            <h1 className="page-title">Applications</h1>
            <p className="page-subtitle">Manage and track your job applications pipeline.</p>
          </div>
          <button 
            className="add-job-btn"
            onClick={() => navigate('/applications/new')}
          >
            <MdAdd size={20} /> Add Application
          </button>
        </div>

        {/* Toolbar */}
        <div className="page-toolbar">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          
          <div className="toolbar-actions">
            <button 
              className={`toolbar-btn ${showFilters || (filters.status || filters.platform || filters.locationType || filters.bookmarked) ? 'active' : ''}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <MdFilterList /> Filter
            </button>
            
            <div className="sort-wrapper">
              <MdSort className="sort-icon" />
              <select 
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Expandable Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div 
               className="filters-wrapper"
               initial={{ height: 0, opacity: 0 }}
               animate={{ height: 'auto', opacity: 1 }}
               exit={{ height: 0, opacity: 0 }}
               transition={{ duration: 0.3 }}
            >
              <Filters 
                filters={filters} 
                onFilterChange={handleFilterChange}
                onClear={clearFilters}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <div className="pipeline-tabs">
          {PIPELINE_TABS.map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
              {activeTab === tab && (
                <motion.div 
                  className="tab-indicator" 
                  layoutId="tabIndicator"
                />
              )}
            </button>
          ))}
        </div>
      </header>

      {/* Grid Content */}
      {filteredApplications.length > 0 ? (
        <motion.div 
           className="jobs-grid"
           layout
        >
          <AnimatePresence mode="popLayout">
            {filteredApplications.map((app) => (
              <JobCard 
                key={app.id}
                application={app}
                onDelete={deleteApplication}
                onBookmark={toggleBookmark}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <EmptyState 
           title="No applications found"
           message="We couldn't find any applications matching your criteria."
           action={
             <button className="add-job-btn" onClick={clearFilters}>
                Clear All Filters
             </button>
           }
        />
      )}
    </div>
  );
};

export default Applications;
