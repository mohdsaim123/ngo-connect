import { Link, NavLink } from "react-router-dom";

export function Navigation() {
  return (
    <header className="w-full bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-xl font-semibold text-gray-900">
            NGO Connect
          </Link>

          {/* Links */}
          <div className="flex items-center gap-6">
            <NavLink
              to="/explore"
              className={({ isActive }) =>
                isActive
                  ? "text-green-600 font-medium"
                  : "text-gray-600 hover:text-gray-900"
              }
            >
              Explore
            </NavLink>

            <NavLink
              to="/leaderboard"
              className={({ isActive }) =>
                isActive
                  ? "text-green-600 font-medium"
                  : "text-gray-600 hover:text-gray-900"
              }
            >
              Leaderboard
            </NavLink>

            <NavLink
              to="/volunteer"
              className={({ isActive }) =>
                isActive
                  ? "text-green-600 font-medium"
                  : "text-gray-600 hover:text-gray-900"
              }
            >
              Volunteer
            </NavLink>

            <NavLink
              to="/login"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-600 to-blue-600 text-white hover:opacity-90"
            >
              Login
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
}
