import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import Cars from "./Pages/Cars";
import CarDetails from "./Pages/CarDeatils";
import MyBooking from "./Pages/MyBooking";

import Layout from "./Pages/Owner/Layout";
import Dashboard from "./Pages/Owner/Dashboard";
import AddCar from "./Pages/Owner/Addcar";
import ManageBooking from "./Pages/Owner/ManageBooking";
import ManageCar from "./Pages/Owner/ManageCar";
import Login from "./Components/Login";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  const location = useLocation();
  const isOwnerPath = location.pathname.startsWith("/owner");
   
  return (
    <>
     {showLogin &&  <Login setShowLogin={setShowLogin}/>}
      {/* Show Navbar only on user pages */}
      {!isOwnerPath && <Navbar setShowLogin={setShowLogin} />}

      <Routes>
        {/* User Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/car-details/:id" element={<CarDetails />} />
        <Route path="/my-bookings" element={<MyBooking />} />

        {/* Owner Routes */}
        <Route path="/owner" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="add-car" element={<AddCar />} />
          <Route path="manage-cars" element={<ManageCar />} />
          <Route path="manage-bookings" element={<ManageBooking />} />
        </Route>
      </Routes>

      {/* Show Footer only on user pages */}
      {!isOwnerPath && <Footer />}
    </>
  );
}

export default App;