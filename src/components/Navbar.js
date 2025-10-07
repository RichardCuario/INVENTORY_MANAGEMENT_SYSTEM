import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-blue-500 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Inventory System</h1>
      <ul className="flex space-x-4">
        <li><a href="/dashboard" className="hover:underline">Dashboard</a></li>
        <li><a href="/" className="hover:underline">Logout</a></li>
      </ul>
    </nav>
  );
}

