import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="w-58 h-148 bg-yellow-500 p-5 flex flex-col">
      <Link className="font-bold">Menu</Link>
      <Link to="/"className="mt-3">Dashboard</Link>
      <Link to="/about" className="mt-3">About</Link>
      <Link to="/student" className="mt-3">Students</Link>
      <Link to="/setting" className="mt-3">Settings</Link>
      <Link to="/crash" className="mt-3">Crash Test</Link>
      <Link to="/ai" className="mt-3">AI Chat</Link>
    </div>
  )
}

export default Sidebar