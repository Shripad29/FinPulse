
function Navbar({ title, description, onMenuClick }) {
  return (
    <header className="flex min-h-20 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-900 sm:px-6 lg:px-8">

      {/* Left section: Mobile menu and page information */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
        >
          ☰
        </button>

        {/* Page information */}
        <div className="min-w-0">
          <h2 className="heading truncate text-lg font-bold sm:text-xl">
            {title}
          </h2>

          <p className="muted-text hidden text-sm sm:block">
            {description}
          </p>
        </div>
      </div>

      {/* Right section: Search and profile
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">

        <input
          type="text"
          placeholder="Search transactions..."
          aria-label="Search transactions"
          className="input-field w-32 px-3 py-2 text-xs sm:w-48 sm:text-sm lg:w-64"
        />

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 dark:bg-blue-900 dark:text-blue-200 sm:h-10 sm:w-10">
          S
        </div>
      </div> */}
    </header>
  );
}

export default Navbar;
