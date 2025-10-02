import React from 'react';
import { Link } from 'react-router-dom';
import './navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-wrapper">
                <Link to="/" className="brand-logo">Mechanic Finder</Link>
                <ul className="nav-menu">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/mechanics">Find Mechanics</Link></li>
                    <li><Link to="/register-mechanic">Register as Mechanic</Link></li>
                    <li><Link to="/login">Login</Link></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;