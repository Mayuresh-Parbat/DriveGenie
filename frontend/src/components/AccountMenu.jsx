import { useState } from "react";
import { Link } from "react-router-dom";

function AccountMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="account-menu">
      <button
        type="button"
        className="account-trigger"
        onClick={() => setIsOpen((currentValue) => !currentValue)}
        aria-expanded={isOpen}
      >
        <span className="account-avatar">👤</span>
        <span>Account</span>
        <span className="account-arrow">{isOpen ? "▲" : "▼"}</span>
      </button>
      
      {isOpen && (
        <div className="account-dropdown">
          <div className="account-dropdown-header">
            <p>DriveGenie Account</p>
            <span>Save cars and manage your journey.</span>
          </div>

          <Link to="/signup" onClick={() => setIsOpen(false)}>
            <span>✨</span>
            Sign Up
          </Link>

          <Link to="/signin" onClick={() => setIsOpen(false)}>
            <span>🔐</span>
            Sign In
          </Link>

          <Link to="/wishlist" onClick={() => setIsOpen(false)}>
            <span>❤️</span>
            My Wishlist
          </Link>
        </div>
      )}
    </div>
  );
}

export default AccountMenu;
