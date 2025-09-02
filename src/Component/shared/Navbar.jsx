import React from 'react'
import { Link } from 'react-router';

const Navbar = () => {
      


const navItems = [
    { name: "Home",
      path:"/"
     },
     { name: "About Us",
      path:"/about us"
     },
     { name: "Shop",
      path:"/shop"
     },
    { name: "Contact",
      path:"/contact"
     },
    
  ];


  return (
    <div>
        <div className="navbar bg-base-100 shadow-sm text-red-500 font-bold">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow space-y-5">

  {
    navItems?.map((item,index) =>(
        <li key={index}>{item.name}</li>

  ))
  }

      </ul>
    </div>
    <a className="btn btn-ghost text-xl">E-shop</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal space-x-5">
       {
    navItems?.map((item,index) =>(
        <Link to={item.path} key={index}>{item.name}</Link>

  ))
  }
    </ul>
  </div>
  <div className="navbar-end">
  <button className="btn btn-error">Login</button>
  </div>
</div>
   
    </div>
  )
}

export default Navbar