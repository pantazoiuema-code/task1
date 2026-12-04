import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign_up/SignUp.jsx'
import HomeNelogPage from './pages/homepage_nelogat/HomeNelog.jsx'
import HomeLogPage from './pages/homepage_logat/HomeLog.jsx'
import LogInPage from './pages/log_in/login.jsx'
import ForgotPassPage from './pages/log_in/forgot/forgot.jsx'
import ProfilePage from './pages/profile/profile.jsx'
import AddPage from './pages/add/add_video.jsx'

function App() {

 return (
  <div className='container'>
    {/*<SignUpPage />
    <HomeNelogPage/>
    <HomeLogPage/>
    <LogInPage/>
    <ForgotPassPage/>
    <ProfilePage/>
    <AddPage/>*/}
    <ProfilePage/>
  </div>
 )
}

export default App
