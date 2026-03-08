import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? "text-blue-600 font-bold" : "text-gray-600 hover:text-blue-500";
  };

  return (
    <nav className="bg-white shadow-sm border-b px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-extrabold text-blue-800 tracking-tight">
          MultiSystem<span className="text-blue-500">Hub</span>
        </Link>
        <div className="flex gap-6 font-medium">
          <Link to="/ihadir" className={isActive('/ihadir') || isActive('/') ? "text-blue-600 font-bold" : "text-gray-600 hover:text-blue-500"}>I Hadir</Link>
          <Link to="/assesshub" className={isActive('/assesshub')}>AssessHub</Link>
          <Link to="/nutrition" className={isActive('/nutrition')}>Nutrition</Link>
        </div>
        <div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition-colors">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
