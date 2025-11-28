import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './Dashboard.css';

const Dashboard = () => {
  const { theme } = useTheme();

  return (
    <div className={`dashboard ${theme}`}>
      <h2>Dashboard</h2>
      <div className="dashboard-cards">
        <div className={`card ${theme}`}>
          <h3>📚 Courses</h3>
          <p className="card-number">8</p>
          <p>Active Courses</p>
        </div>
        <div className={`card ${theme}`}>
          <h3>📝 Assignments</h3>
          <p className="card-number">12</p>
          <p>Pending Tasks</p>
        </div>
        <div className={`card ${theme}`}>
          <h3>📊 Attendance</h3>
          <p className="card-number">92%</p>
          <p>Overall Attendance</p>
        </div>
        <div className={`card ${theme}`}>
          <h3>⭐ GPA</h3>
          <p className="card-number">8.5</p>
          <p>Current CGPA</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
