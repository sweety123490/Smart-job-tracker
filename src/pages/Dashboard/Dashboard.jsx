import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  MdWork, 
  MdEventAvailable, 
  MdCheckCircle, 
  MdCancel, 
  MdBookmark 
} from 'react-icons/md';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import useApplications from '../../hooks/useApplications';
import StatsCard from '../../components/StatsCard/StatsCard';
import { getMonthlyStats, getStatusDistribution } from '../../utils/helpers';
import './Dashboard.css';

const COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];

const Dashboard = () => {
  const { applications } = useApplications();

  const stats = useMemo(() => {
    const total = applications.length;
    const interviews = applications.filter(app => app.status === 'Interview Scheduled' || app.status === 'Interviewing').length;
    const offers = applications.filter(app => app.status === 'Offer Received').length;
    const rejections = applications.filter(app => app.status === 'Rejected').length;
    const bookmarked = applications.filter(app => app.bookmarked).length;

    return [
      { id: 1, title: 'Total Applications', value: total, icon: <MdWork />, color: '#3b82f6', subtitle: 'Global applications' },
      { id: 2, title: 'Interviews Scheduled', value: interviews, icon: <MdEventAvailable />, color: '#f59e0b', subtitle: 'Ready to shine' },
      { id: 3, title: 'Offers Received', value: offers, icon: <MdCheckCircle />, color: '#10b981', subtitle: 'Success rate' },
      { id: 4, title: 'Rejections', value: rejections, icon: <MdCancel />, color: '#ef4444', subtitle: 'Keep pushing' },
      { id: 5, title: 'Bookmarked Jobs', value: bookmarked, icon: <MdBookmark />, color: '#8b5cf6', subtitle: 'Target roles' },
    ];
  }, [applications]);

  const chartData = useMemo(() => getMonthlyStats(applications), [applications]);
  const statusData = useMemo(() => getStatusDistribution(applications), [applications]);

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.5 }}
        >
          <h1 className="dashboard-title">Track your job search smarter.</h1>
          <p className="dashboard-subtitle">Everything you need to manage your applications in one place.</p>
        </motion.div>
      </header>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <StatsCard key={stat.id} {...stat} delay={idx * 0.1} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="dashboard-charts">
        {/* Monthly Trend */}
        <motion.div 
          className="chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <h3 className="chart-title">Monthly Applications Trend</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="shortMonth" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#F1F5F9' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Status Distribution */}
        <motion.div 
          className="chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <h3 className="chart-title">Application Status Distribution</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pie-legend">
              {statusData.map((entry, index) => (
                <div key={entry.name} className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="legend-text">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
