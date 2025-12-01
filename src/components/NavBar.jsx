import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav className="navbar">
      {/* Logo */}
      {/* <h1 className="logo">Logo</h1> */}
      <img className='' src="/images/shapefunLogo.png" alt="" />

      {/* Navigation Links */}
      <ul className="nav-links ">
        <li>
          <Link to="/">Trade</Link>
        </li>
        <li>
          <Link to="/about">Rewards</Link>
        </li>
        <li>
          <Link to="/services">Morph Launch</Link>
        </li>
        <li>
          <Link to="/contact">Community</Link>
        </li>
        <li>
          <Link to="/contact">Docs</Link>
        </li>
      </ul>
      
      {/* Buttons */}
      <div className="nav-buttons">
        <button className="btn-border">
          <img src="/images/bnb-chain.png" alt="" className='w-8 h-6' />
          <svg 
            className="chevron-icon pr-2 text-amber-50" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="4"
          >
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </button>
        <button className="btn-filled">
          Connect wallet
        </button>
      </div>
    </nav>
  );
};

export default NavBar;