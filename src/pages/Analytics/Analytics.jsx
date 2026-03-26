import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend,
  AreaChart,
  Area
} from 'recharts';
import useApplications from '../../hooks/useApplications';
import StatsCard from '../../components/StatsCard/StatsCard';
import { 
  getMonthlyStats, 
  getStatusDistribution, 
  getPlatformDistribution, 
  getSalaryDistribution 
} from '../../utils/helpers';
import { MdTrendingUp, MdPieChart, MdLanguage, MdPayment } from 'react-icons/md';
import './Analytics.css';

const COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899'];

const Analytics = () => {
  const { applications } = useApplications();

  const monthlyStats = useMemo(() => getMonthlyStats(applications), [applications]);
  const statusStats = useMemo(() => getStatusDistribution(applications), [applications]);
  const platformStats = useMemo(() => getPlatformDistribution(applications), [applications]);
  const salaryStats = useMemo(() => getSalaryDistribution(applications), [applications]);

  const avgSalary = useMemo(() => {
    if (!applications.length) return 0;
    const total = applications.reduce((sum, app) => sum + (app.salary || 0), 0);
    return Math.round(total / applications.length);
  }, [applications]);

  const topPlatform = useMemo(() => {
    if (!platformStats.length) return 'N/A';
    return platformStats[0].name;
  }, [platformStats]);

  const successRate = useMemo(() => {
    if (!applications.length) return '0%';
    const offers = applications.filter(app => app.status === 'Offer Received').length;
    return `${Math.round((offers / applications.length) * 100)}%`;
  }, [applications]);

  return (
    <div className="analytics-page">
      <header className="page-header">
        <h1 className="page-title">Job Search Insights</h1>
        <p className="page-subtitle">Detailed breakdown of your application performance and trends.</p>
      </header>

      {/* Summary Stats */}
      <div className="analytics-summary-grid">
        <StatsCard 
          title="Avg. Target Salary" 
          value={`₹${(avgSalary / 100000).toFixed(1)}L`} 
          icon={<MdPayment />} 
          color="#3b82f6" 
          subtitle="Based on apps" 
        />
        <StatsCard 
          title="Success Rate" 
          value={successRate} 
          icon={<MdTrendingUp />} 
          color="#10b981" 
          subtitle="Offer received" 
        />
        <StatsCard 
          title="Primary Platform" 
          value={topPlatform} 
          icon={<MdLanguage />} 
          color="#f59e0b" 
          subtitle="Most applied via" 
        />
        <StatsCard 
          title="Total Statuses" 
          value={statusStats.length} 
          icon={<MdPieChart />} 
          color="#8b5cf6" 
          subtitle="Variety of stages" 
        />
      </div>

      <div className="analytics-charts-grid">
        {/* Salary Distribution */}
        <motion.div 
          className="chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="chart-title">Salary Range Distribution</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salaryStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#F1F5F9' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Bar dataKey="value" name="Applications" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Platform breakdown */}
        <motion.div 
          className="chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="chart-title">Platform-wise Distribution</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={platformStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {platformStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Legend layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Status Area Chart */}
        <motion.div 
          className="chart-card full-width"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="chart-title">Application Trend Overview</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={monthlyStats}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="shortMonth" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#3b82f6" 
                  fillOpacity={1} 
                  fill="url(#colorCount)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;
