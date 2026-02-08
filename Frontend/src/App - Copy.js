import './App.css';
import Navbar from './Navbar';
import Home from './components/home';
import About from './components/about';
import Assets from './components/assests';
import Login from './components/Login';
import Landing from './components/Landing';
import { useState } from 'react';

function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // Start with landing
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  const handleLoginSuccess = (email) => {
    setUserName(email);
    setIsLoggedIn(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('landing');
    setUserName('');
  };

  // Show landing page if not on landing or logged in
  if (currentPage === 'landing' && !isLoggedIn) {
    return <Landing onLoginClick={() => setCurrentPage('login')} />;
  }

  // Show login page if login is requested
  if (currentPage === 'login' && !isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home />;
      case 'about':
        return <About />;
      case 'assets':
        return <Assets />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="App">
      <Navbar onNavigate={setCurrentPage} userName={userName} onLogout={handleLogout} />
      <div style={{ minHeight: '100vh' }}>
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
