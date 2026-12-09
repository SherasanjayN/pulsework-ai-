import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import Login from './pages/Login'
import Counter from './components/Counter'
import UserInput from './components/UserInput'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import Contacts from './components/Contacts'
import Crash from './pages/Crash'
import ErrorBoundary from './components/ErrorBoundary'
import { Routes,Route } from 'react-router-dom'
import Register from './pages/Register'
import AiChat from './pages/AiChat'

const App = () => {
  return (
    <>
    <Navbar/>
    <div className="flex">
      <Sidebar/>
      <ErrorBoundary>
      <Routes>
        <Route path="/" element={<DashBoard/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/student" element={<Students/>}/>
        <Route path="/setting" element={<Settings/>}/>
        <Route path="/contacts" element={<Contacts/>}/>
        <Route path="/crash" element={<Crash/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/ai" element={<AiChat/>}/>
      </Routes>
      </ErrorBoundary>
      {/* <Counter/> */}
    </div>
    <Footer/>
    {/* <Login/> */}
    {/* <UserInput/> */}
    </>
  )
}
export default App