import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './Courses.css';

const Courses = () => {
  const { theme } = useTheme();

  const courses = [
    { code: 'CSE101', name: 'Data Structures', credits: 4, grade: 'A' },
    { code: 'CSE102', name: 'Web Technologies', credits: 3, grade: 'A+' },
    { code: 'CSE103', name: 'Database Management', credits: 4, grade: 'A' },
    { code: 'CSE104', name: 'Operating Systems', credits: 3, grade: 'B+' },
    { code: 'CSE105', name: 'Computer Networks', credits: 4, grade: 'A' },
  ];

  return (
    <div className={`courses ${theme}`}>
      <h2>Current Courses</h2>
      <div className={`courses-table ${theme}`}>
        <table>
          <thead>
            <tr>
              <th>Course Code</th>
              <th>Course Name</th>
              <th>Credits</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course, index) => (
              <tr key={index}>
                <td>{course.code}</td>
                <td>{course.name}</td>
                <td>{course.credits}</td>
                <td>
                  <span className={`grade ${theme}`}>{course.grade}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Courses;
