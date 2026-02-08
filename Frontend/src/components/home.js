import React, { useState, useEffect } from 'react';
import { dashboardAPI } from '../services/api';
import '../styles/Pages.css';

function Home() {
  const [stats, setStats] = useState([
    { icon: '📦', label: 'Total Assets', value: '2,456' },
    { icon: '🚚', label: 'In Transit', value: '342' },
    { icon: '✅', label: 'Delivered', value: '8,923' },
    { icon: '⚠️', label: 'Pending', value: '127' }
  ]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const response = await dashboardAPI.getDashboardStats();
        
        if (response.data.stats) {
          setStats([
            { icon: '📦', label: 'Total Assets', value: response.data.stats.totalAssets || '2,456' },
            { icon: '🚚', label: 'In Transit', value: response.data.stats.inTransit || '342' },
            { icon: '✅', label: 'Delivered', value: response.data.stats.delivered || '8,923' },
            { icon: '⚠️', label: 'Pending', value: response.data.stats.pending || '127' }
          ]);
        }
        setLoading(false);
      } catch (err) {
        console.error('Error fetching stats:', err);
        setLoading(false);
      }
    };

    const fetchActivities = async () => {
      try {
        const response = await dashboardAPI.getRecentActivity(3);
        if (response.data.activities) {
          setActivities(response.data.activities);
        }
      } catch (err) {
        console.error('Error fetching activities:', err);
        setActivities([
          { status: 'PENDING', title: 'Order #2024-001 Created', time: '2 hours ago' },
          { status: 'IN TRANSIT', title: 'Shipment #SH-5432 Departed', time: '4 hours ago' },
          { status: 'DELIVERED', title: 'Order #2023-999 Delivered', time: '1 day ago' }
        ]);
      }
    };

    fetchDashboardData();
    fetchActivities();
  }, []);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome to Supply Chain Management System</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-label">{stat.label}</div>
            <div className="stat-value">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="content-section">
        <div className="content-box">
          <h2>📊 Key Metrics</h2>
          <ul className="feature-list">
            <li>Real-time asset tracking and monitoring</li>
            <li>Automated inventory management</li>
            <li>Supply chain visibility and transparency</li>
            <li>Route optimization and logistics planning</li>
            <li>Performance analytics and reporting</li>
            <li>Integration with third-party providers</li>
          </ul>
        </div>

        <div className="content-box">
          <h2>🎯 Quick Actions</h2>
          <div className="action-buttons">
            <button className="action-btn">📋 Create New Order</button>
            <button className="action-btn">👁️ Track Shipment</button>
            <button className="action-btn">📈 View Reports</button>
            <button className="action-btn">⚙️ Settings</button>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="activity-section">
        <h2>🔔 Recent Activity</h2>
        <div className="activity-list">
          {activities.length > 0 ? (
            activities.map((activity, index) => (
              <div key={index} className="activity-item">
                <span className={`activity-badge ${activity.status.toLowerCase().replace(' ', '-')}`}>
                  {activity.status}
                </span>
                <div className="activity-details">
                  <p className="activity-title">{activity.title}</p>
                  <p className="activity-time">{activity.time}</p>
                </div>
              </div>
            ))
          ) : (
            <p>No recent activities</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;