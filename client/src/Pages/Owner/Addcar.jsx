import React, { useState } from "react";
import { assets } from "../../assets/Assets/assets";

function Addcar() {
  const [image, setImage] = useState(null);
  const currency = import.meta.env.VITE_CURRENCY;

  const [car, setCar] = useState({
    brand: "",
    model: "",
    year: "",
    pricePerDay: "",
    category: "",
    transmission: "",
    fuel_type: "",
    seating_capacity: "",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCar((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmitHandler = (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please upload a car image.");
      return;
    }

    console.log({
      ...car,
      image,
    });
  };

  return (
    <div className="px-4 py-6">
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col gap-5 text-sm text-gray-600 max-w-3xl"
      >
        {/* Upload Image */}
        <div className="flex items-center gap-4">
          <label htmlFor="car-image" className="cursor-pointer">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_icon}
              alt="Upload Car"
              className="w-24 h-24 object-cover rounded-lg border"
            />
          </label>

          <input
            id="car-image"
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />

          <p>Upload a picture of your car</p>
        </div>

        {/* Brand & Model */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label htmlFor="brand">Brand</label>
            <input
              id="brand"
              name="brand"
              type="text"
              placeholder="BMW"
              value={car.brand}
              onChange={handleChange}
              required
              className="border border-borderColor rounded-md px-3 py-2 mt-1 outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="model">Model</label>
            <input
              id="model"
              name="model"
              type="text"
              placeholder="X5"
              value={car.model}
              onChange={handleChange}
              required
              className="border border-borderColor rounded-md px-3 py-2 mt-1 outline-none"
            />
          </div>
        </div>

        {/* Year, Price & Category */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col">
            <label htmlFor="year">Year</label>
            <input
              id="year"
              name="year"
              type="number"
              placeholder="2026"
              value={car.year}
              onChange={handleChange}
              required
              className="border border-borderColor rounded-md px-3 py-2 mt-1 outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="pricePerDay">
              Daily Price ({currency})
            </label>
            <input
              id="pricePerDay"
              name="pricePerDay"
              type="number"
              placeholder="100"
              value={car.pricePerDay}
              onChange={handleChange}
              required
              className="border border-borderColor rounded-md px-3 py-2 mt-1 outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={car.category}
              onChange={handleChange}
              required
              className="border border-borderColor rounded-md px-3 py-2 mt-1 outline-none"
            >
              <option value="">Select Category</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Van">Van</option>
            </select>
          </div>
        </div>

        {/* Transmission, Fuel & Seating */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col">
            <label htmlFor="transmission">Transmission</label>
            <select
              id="transmission"
              name="transmission"
              value={car.transmission}
              onChange={handleChange}
              required
              className="border border-borderColor rounded-md px-3 py-2 mt-1 outline-none"
            >
              <option value="">Select Transmission</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="Semi Automatic">Semi Automatic</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label htmlFor="fuel_type">Fuel Type</label>
            <select
              id="fuel_type"
              name="fuel_type"
              value={car.fuel_type}
              onChange={handleChange}
              required
              className="border border-borderColor rounded-md px-3 py-2 mt-1 outline-none"
            >
              <option value="">Select Fuel Type</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Gas">Gas</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label htmlFor="seating_capacity">
              Seating Capacity
            </label>
            <input
              id="seating_capacity"
              name="seating_capacity"
              type="number"
              placeholder="5"
              value={car.seating_capacity}
              onChange={handleChange}
              required
              className="border border-borderColor rounded-md px-3 py-2 mt-1 outline-none"
            />
          </div>
        </div>

        {/* Location */}
        <div className="flex flex-col">
          <label htmlFor="location">Location</label>
          <select
            id="location"
            name="location"
            value={car.location}
            onChange={handleChange}
            required
            className="border border-borderColor rounded-md px-3 py-2 mt-1 outline-none"
          >
            <option value="">Select Location</option>
            <option value="New York">New York</option>
            <option value="Los Angeles">Los Angeles</option>
            <option value="Houston">Houston</option>
            <option value="Chicago">Chicago</option>
          </select>
        </div>

        {/* Description */}
        <div className="flex flex-col">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            placeholder="A luxury SUV with spacious interior..."
            value={car.description}
            onChange={handleChange}
            required
            className="border border-borderColor rounded-md px-3 py-2 mt-1 outline-none resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 px-6 py-3 mt-2 bg-primary text-white font-medium rounded-md hover:opacity-90 transition"
        >
          <img
            src={assets.tick_icon}
            alt="Ticket"
            className="w-5 h-5"
          />
          List Your Car
        </button>
      </form>
    </div>
  );
}

export default Addcar;