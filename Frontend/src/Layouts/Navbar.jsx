import React from "react";
import { NavLink } from "react-router-dom";
import { getData } from "../context/userContext";
import axios from "axios";
import { toast } from "sonner";

const Navbar = () => {
  const { user, setUser } = getData();
  const accessToken = localStorage.getItem("accessToken");
  const logoutHandle = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/user/logout",
        {},
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      if (res.data.success) {
        if (res.data.success) {
          setUser(null); 
          localStorage.clear();
          toast.success(res.data.message);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-gray-50 text-black">
      <div className="navbar shadow-sm">
        {/* LEFT - Logo + Mobile Menu */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>

            {/* MOBILE DROPDOWN */}
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to="/features">Features</NavLink>
              </li>
              <li>
                <NavLink to="/about">About</NavLink>
              </li>
              <li>
                <NavLink to="/pricing">Pricing</NavLink>
              </li>
            </ul>
          </div>

          <NavLink to="/" className="btn btn-ghost text-xl">
            Note-App
          </NavLink>
        </div>

        {/* CENTER - Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink to="/features">Features</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/pricing">Pricing</NavLink>
            </li>
          </ul>
        </div>

        {/* RIGHT - Auth Buttons */}
        <div className="navbar-end">
          {user ? (
            <button onClick={logoutHandle} className="btn">
              Logout
            </button>
          ) : (
            <NavLink to="/login" className="btn">
              Sign up
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
