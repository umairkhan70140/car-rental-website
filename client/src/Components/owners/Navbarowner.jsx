import React from "react";
import { Link } from "react-router-dom";
import { assets, dummyUserData } from "../../assets/Assets/assets";

function Navbarowner() {
  const user = dummyUserData;

  return (
    <div className="flex items-center justify-between px-6 md:px-10 py-4 text-gray-500 border-b border-borderColor">
      <Link to="/">
        <img src={assets.logo} alt="Logo" className="h-7" />
      </Link>

      <p className="font-medium">
        Welcome, {user?.name || "Owner"}
      </p>
    </div>
  );
}

export default Navbarowner;