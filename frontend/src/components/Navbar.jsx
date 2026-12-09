import React from 'react'
import { Link } from 'react-router-dom'


function Navbar(){
    return(
        <nav className="bg-green-500 text-2xl p-4 text-white">
            <h1 className="text-xl font-bold">student Management System</h1>
            <div className="flex space-x-4">
                <Link to="/register" className="hover:underline">Register</Link>
                <Link to="/login" className="hover:underline">Login</Link>
            </div>
        </nav>
    )
}

export default Navbar