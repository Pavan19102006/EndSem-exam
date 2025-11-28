import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './StudentInfo.css';

const StudentInfo = () => {
  const { theme } = useTheme();

  return (
    <div className={`student-info ${theme}`}>
      <h2>Student Information</h2>
      <div className={`info-container ${theme}`}>
        <div className="info-row">
          <span className="info-label">Name:</span>
          <span className="info-value">Pavan Prasad Boppana</span>
        </div>
        <div className="info-row">
          <span className="info-label">Registration Number:</span>
          <span className="info-value">2200030XXX</span>
        </div>
        <div className="info-row">
          <span className="info-label">Department:</span>
          <span className="info-value">Computer Science & Engineering</span>
        </div>
        <div className="info-row">
          <span className="info-label">Year:</span>
          <span className="info-value">3rd Year</span>
        </div>
        <div className="info-row">
          <span className="info-label">Email:</span>
          <span className="info-value">student@kluniversity.in</span>
        </div>
      </div>
    </div>
  );
};

export default StudentInfo;
