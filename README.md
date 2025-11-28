# KL Student Portal - Theme Switcher

A React-based KL Student Portal with Light/Dark mode theme switcher using Context API.

## Features

- **Theme Context API**: Global state management for light/dark themes
- **Multiple Components**: Header, Dashboard, Student Info, and Courses sections
- **Toggle Button**: Easy theme switching with a button in the header
- **Responsive Design**: Clean and modern UI that works across devices
- **Smooth Transitions**: Seamless theme switching animations

## Project Structure

```
kl-student-portal/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── Dashboard.js
│   │   ├── Dashboard.css
│   │   ├── StudentInfo.js
│   │   ├── StudentInfo.css
│   │   ├── Courses.js
│   │   └── Courses.css
│   ├── context/
│   │   └── ThemeContext.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Installation and Setup

1. Navigate to the project directory:
```bash
cd "kl-student-portal"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## How It Works

### Theme Context
- Created using `createContext()` from React
- Provides `theme` state (light/dark) and `toggleTheme` function
- Wraps the entire application with `ThemeProvider`

### Components
- **Header**: Contains the theme toggle button
- **Dashboard**: Shows key statistics cards
- **StudentInfo**: Displays student details
- **Courses**: Lists enrolled courses in a table

All components use the `useTheme()` hook to access current theme and apply appropriate styles.

## Technologies Used

- React 18
- React Context API
- CSS3 with smooth transitions
- Create React App

## Assignment Requirements Met

✅ Implemented global Light/Dark mode for KL Student Portal  
✅ Created Theme-Context with Light and Dark modes  
✅ Wrapped the application in the provider  
✅ Added a toggle button in the header  
✅ Ensured the selected theme applies across multiple components
