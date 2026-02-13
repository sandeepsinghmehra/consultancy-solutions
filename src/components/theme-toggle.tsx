"use client";

type Theme = "dark" | "light";

const STORAGE_KEY = "cs-theme";

function currentTheme(): Theme {
  const active = document.documentElement.getAttribute("data-theme");
  return active === "light" ? "light" : "dark";
}

export function ThemeToggle() {
  function toggleTheme() {
    const nextTheme: Theme = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle-btn"
      aria-label="Toggle color mode"
      title="Toggle theme"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="theme-icon theme-icon-sun"
      >
        <path
          fill="currentColor"
          d="M12 4a1 1 0 0 1 1 1v1.1a1 1 0 1 1-2 0V5a1 1 0 0 1 1-1Zm0 12.8a4.8 4.8 0 1 0 0-9.6 4.8 4.8 0 0 0 0 9.6Zm7-5.8a1 1 0 0 1 1-1h1.1a1 1 0 1 1 0 2H20a1 1 0 0 1-1-1ZM4 12a1 1 0 0 1 1-1h1.1a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1Zm12.3 5.3a1 1 0 0 1 1.4 0l.8.8a1 1 0 1 1-1.4 1.4l-.8-.8a1 1 0 0 1 0-1.4Zm-9.8-9.8a1 1 0 0 1 1.4 0l.8.8A1 1 0 0 1 7.3 9.7l-.8-.8a1 1 0 0 1 0-1.4Zm11.2 0a1 1 0 0 1 0 1.4l-.8.8a1 1 0 1 1-1.4-1.4l.8-.8a1 1 0 0 1 1.4 0Zm-9.8 9.8a1 1 0 0 1 0 1.4l-.8.8a1 1 0 0 1-1.4-1.4l.8-.8a1 1 0 0 1 1.4 0ZM12 17.8a1 1 0 0 1 1 1V20a1 1 0 1 1-2 0v-1.2a1 1 0 0 1 1-1Z"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="theme-icon theme-icon-moon"
      >
        <path
          fill="currentColor"
          d="M14.2 2.5a1 1 0 0 1 .7 1.7 7.7 7.7 0 0 0-2.3 5.5 7.9 7.9 0 0 0 7.8 7.8 7.6 7.6 0 0 0 1.9-.2 1 1 0 0 1 1.1 1.4A10 10 0 1 1 13 1.6a1 1 0 0 1 1.2.9ZM4 12a8 8 0 0 0 14.3 4.9h-.2a9.9 9.9 0 0 1-9.8-9.8V6.8A8 8 0 0 0 4 12Z"
        />
      </svg>
    </button>
  );
}
