import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const activeLink = 'text-white bg-indigo-700';
  const inactiveLink = 'text-indigo-200 hover:text-white hover:bg-indigo-700';

  return (
    <nav className="bg-indigo-600 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-white text-2xl font-bold">
            ProjeData
          </Link>
          <div className="flex space-x-4">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `${isActive ? activeLink : inactiveLink} px-3 py-2 rounded-md text-sm font-medium`
              }
            >
              Produtos
            </NavLink>
            <NavLink
              to="/raw-materials"
              className={({ isActive }) =>
                `${isActive ? activeLink : inactiveLink} px-3 py-2 rounded-md text-sm font-medium`
              }
            >
              Matérias-Primas
            </NavLink>
            <NavLink
              to="/productions"
              className={({ isActive }) =>
                `${isActive ? activeLink : inactiveLink} px-3 py-2 rounded-md text-sm font-medium`
              }
            >
              Sugestões de Produção
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
