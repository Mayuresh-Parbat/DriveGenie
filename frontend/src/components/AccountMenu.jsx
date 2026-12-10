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
