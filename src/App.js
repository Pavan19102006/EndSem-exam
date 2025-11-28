import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import StudentInfo from './components/StudentInfo';
import Courses from './components/Courses';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <Header />
        <main className="main-content">
          <Dashboard />
          <StudentInfo />
          <Courses />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
