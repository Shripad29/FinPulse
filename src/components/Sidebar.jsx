
import { NavLink } from "react-router-dom";

function Sidebar({ isMobileMenuOpen, setIsMobileMenuOpen }) {
  // Shared styling for all navigation links.
  const linkStyle = ({ isActive }) =>
    `rounded-lg px-3 py-2 transition-colors ${
      isActive
        ? "bg-blue-600 text-white font-medium"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
    }`;

  // Close mobile menu after selecting a page.
  function handleNavigation() {
    setIsMobileMenuOpen(false);
  }

  return (
    <>
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex min-h-screen w-64 shrink-0 flex-col
          border-r border-slate-200 bg-white p-6
          text-slate-900 dark:border-slate-800
          dark:bg-slate-950 dark:text-white
         transition-transform duration-600 ease-in-out

          md:sticky md:top-0 md:z-20 md:translate-x-0

          ${
            isMobileMenuOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* Sidebar heading */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">FinPulse</h1>

          {/* Mobile close button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden"
          >
            ✕
          </button>
        </div>

        {/* Navigation links */}
        <nav className="mt-10 flex flex-col gap-3">
          <NavLink
            to="/"
            className={linkStyle}
            onClick={handleNavigation}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/transactions"
            className={linkStyle}
            onClick={handleNavigation}
          >
            Transactions
          </NavLink>

          <NavLink
            to="/customers"
            className={linkStyle}
            onClick={handleNavigation}
          >
            Customers
          </NavLink>

          <NavLink
            to="/analytics"
            className={linkStyle}
            onClick={handleNavigation}
          >
            Analytics
          </NavLink>

          <NavLink
            to="/settings"
            className={linkStyle}
            onClick={handleNavigation}
          >
            Settings
          </NavLink>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
