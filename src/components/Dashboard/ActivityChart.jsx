import { useState } from "react";
import { useSelector } from "react-redux";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const ActivityChart = () => {
  const { activity } = useSelector(state => state.dashboard);
  const [timeRange, setTimeRange] = useState('weekly'); 

  const getChartData = () => {
    if (!activity) return [];
    
    switch(timeRange) {
      case 'weekly':
        return activity.weeklyLearning || [];
      case 'monthly':
        return activity.lastMonthWeekly || [];
      case 'yearly':
        return activity.lastYearMonthly || [];
      default:
        return activity.weeklyLearning || [];
    }
  };

  const getChartConfig = () => {
    switch(timeRange) {
      case 'weekly':
        return {
          dataKey: 'hours',
          label: 'Learning Hours',
          xAxisKey: 'day',
          color: '#3b82f6',
          tooltipLabel: 'Hours'
        };
      case 'monthly':
        return {
          dataKey: 'score',
          label: 'Weekly Score',
          xAxisKey: 'week',
          color: '#10b981',
          tooltipLabel: 'Score'
        };
      case 'yearly':
        return {
          dataKey: 'score',
          label: 'Monthly Score',
          xAxisKey: 'month',
          color: '#8b5cf6',
          tooltipLabel: 'Score'
        };
      default:
        return {
          dataKey: 'hours',
          label: 'Learning Hours',
          xAxisKey: 'day',
          color: '#3b82f6',
          tooltipLabel: 'Hours'
        };
    }
  };

  const chartData = getChartData();
  const config = getChartConfig();

  return (
    <div className="activity-container">
      <div className="activity-header">
        <h2>Learning Activity</h2>
        <p>Track your learning progress and study patterns</p>
      </div>
      
      <div className="period-tabs">
        <button
          className={`period-tab ${timeRange === 'weekly' ? 'active' : ''}`}
          onClick={() => setTimeRange('weekly')}
        >
          This Week
        </button>
        <button
          className={`period-tab ${timeRange === 'monthly' ? 'active' : ''}`}
          onClick={() => setTimeRange('monthly')}
        >
          Last Month
        </button>
        <button
          className={`period-tab ${timeRange === 'yearly' ? 'active' : ''}`}
          onClick={() => setTimeRange('yearly')}
        >
          Last Year
        </button>
      </div>
      
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey={config.xAxisKey}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              label={{ 
                value: timeRange === 'weekly' ? 'Hours' : 'Score', 
                angle: -90, 
                position: 'insideLeft',
                offset: -10,
                fill: '#64748b'
              }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                padding: '12px'
              }}
              formatter={(value) => [`${value} ${config.tooltipLabel === 'Hours' ? 'hours' : 'points'}`, config.label]}
              labelFormatter={(label) => `${label}`}
            />
            <Bar 
              dataKey={config.dataKey}
              fill={config.color}
              radius={[4, 4, 0, 0]}
              name={config.label}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="stats-summary">
        <div className="stat-item">
          <span className="stat-label">Total {timeRange === 'weekly' ? 'Hours' : 'Score'}</span>
          <span className="stat-value">
            {chartData.reduce((sum, item) => sum + item[config.dataKey], 0).toFixed(1)}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Daily Average</span>
          <span className="stat-value">
            {(chartData.reduce((sum, item) => sum + item[config.dataKey], 0) / chartData.length).toFixed(1)}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Highest</span>
          <span className="stat-value">
            {Math.max(...chartData.map(item => item[config.dataKey]))}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ActivityChart;