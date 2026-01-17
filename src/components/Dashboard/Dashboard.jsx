import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchActivityData, fetchBlogPosts, fetchCoursesData, fetchDashboardData } from '../../Redux/actions/dashboardActions';
import Layout from '../layout/Layout';
import StatsCards from './StatsCards';
import ProgressChart from './ProgressChart';
import BlogCards from './BlogCards';
import ActivityChart from './ActivityChart';
import RecentCourses from './RecentCourses';


const Dashboard = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector(state => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboardData());
    dispatch(fetchActivityData());
    dispatch(fetchCoursesData());
    dispatch(fetchBlogPosts());
  }, [dispatch]);

  if (loading) {
    return (
      <Layout>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
          Loading Dashboard...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <StatsCards />
          <ProgressChart />
          <BlogCards />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <ActivityChart />
          <RecentCourses />
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;