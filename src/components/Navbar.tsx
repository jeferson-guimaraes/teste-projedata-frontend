import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  const activeLink = 'text-white bg-indigo-700';
  const inactiveLink = 'text-indigo-200 hover:text-white hover:bg-indigo-700';

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-indigo-600 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-white text-2xl font-bold">
            ProjeData
          </Link>
          
          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-indigo-200 hover:text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            {!isOpen ? (
              <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            ) : (
              <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex space-x-4">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `${isActive ? activeLink : inactiveLink} px-3 py-2 rounded-md text-sm font-medium`
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/raw-materials"
              className={({ isActive }) =>
                `${isActive ? activeLink : inactiveLink} px-3 py-2 rounded-md text-sm font-medium`
              }
            >
              Raw Materials
            </NavLink>
            <NavLink
              to="/productions"
              className={({ isActive }) =>
                `${isActive ? activeLink : inactiveLink} px-3 py-2 rounded-md text-sm font-medium`
              }
            >
              Production Suggestions
            </NavLink>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <NavLink
                to="/products"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `${isActive ? activeLink : inactiveLink} block px-3 py-2 rounded-md text-base font-medium`
                }
              >
                Products
              </NavLink>
              <NavLink
                to="/raw-materials"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `${isActive ? activeLink : inactiveLink} block px-3 py-2 rounded-md text-base font-medium`
                }
              >
                Raw Materials
              </NavLink>
              <NavLink
                to="/productions"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `${isActive ? activeLink : inactiveLink} block px-3 py-2 rounded-md text-base font-medium`
                }
              >
                Production Suggestions
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
