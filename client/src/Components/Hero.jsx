import React, { useState } from "react";
import { assets, cityList } from "../assets/Assets/assets";

function Hero() {
  const [pickupLocation, setPickupLocation] = useState("");

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-10 bg-light text-center">
      <h1 className="text-4xl md:text-5xl font-semibold">
        Luxury Car & Rent
      </h1>

      <form className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 md:px-6 rounded-lg md:rounded-full w-full max-w-[800px] bg-white shadow-lg">
        {/* Pickup Location */}
        <div className="flex flex-col items-start gap-2">
          <select
            required
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            className="outline-none"
          >
            <option value="">Pickup Location</option>

            {cityList.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          <p className="px-1 text-sm text-gray-500">
            {pickupLocation || "Please Select Location"}
          </p>
        </div>

        {/* Pick-Up Date */}
        <div className="flex flex-col items-start gap-2">
          <label htmlFor="pickup-date">Pick-Up Date</label>

          <input
            type="date"
            id="pickup-date"
            min={new Date().toISOString().split("T")[0]}
            className="text-sm text-gray-500"
            required
          />
        </div>

        {/* Return Date */}
        <div className="flex flex-col items-start gap-2">
          <label htmlFor="return-date">Return Date</label>

          <input
            type="date"
            id="return-date"
            min={new Date().toISOString().split("T")[0]}
            className="text-sm text-gray-500"
            required
          />
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="flex justify-center items-center gap-1 px-9 py-3 max-sm:mt-4 bg-primary hover:bg-primary-dull text-white rounded-full cursor-pointer"
        >
          <img
            src={assets.search_icon}
            alt="search-icon"
            className="brightness-300"
          />
          Search
        </button>
      </form>

      {/* Main Car Image */}
      <img
        src={assets.main_car}
        alt="main-car"
        className="w-84 md:w-120 lg:w-[800px]"
      />
    </div>
  );
}

export default Hero;