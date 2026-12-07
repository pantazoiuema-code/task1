import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign_up/SignUp.jsx'
import HomeNelogPage from './pages/homepage_nelogat/HomeNelog.jsx'
import HomeLogPage from './pages/homepage_logat/HomeLog.jsx'
import LogInPage from './pages/log_in/login.jsx'
import ForgotPage from './pages/log_in/forgot/forgot.jsx'
import ProfilePage from './pages/profile/profile.jsx'
import AddPage from './pages/add/add_video.jsx'
import NavBar from './pages/navbar/navbar.jsx'
import Background from './pages/background/background.jsx'
import SearchPage from './pages/search/SearchPage.jsx';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('homeNelog');

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('homeNelog');
  };

  return (
    <div className='container'>
      <Background currentPage={currentPage} />

      <NavBar 
        isLoggedIn={isLoggedIn} 
        activePage={currentPage} 
        onNavigate={setCurrentPage}
        onLogout={handleLogout}
      />

      <div className="page-content">
        {currentPage === 'homeNelog' && <HomeNelogPage />}
        {currentPage === 'homeLog' && <HomeLogPage />}
        {currentPage === 'login' && (
          <LogInPage 
            setCurrentPage={setCurrentPage}
            onLogin={() => {
              setIsLoggedIn(true);
              setCurrentPage('homeLog'); 
            }} 
          />
        )}
        {currentPage === 'register' && <SignUpPage />}
        {currentPage === 'profile' && <ProfilePage />}
        {currentPage === 'add' && <AddPage />}
        {currentPage === 'forgot' && <ForgotPage />}
        {currentPage === 'search' && <SearchPage />}
      </div>
    </div>
  )
}

export default App