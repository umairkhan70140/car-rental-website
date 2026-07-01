import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { assets, dummyCarData } from "../assets/Assets/assets";
import Loader from "../Components/Loader";


function CarDeatils() {
  const { id } = useParams();
  const navigate = useNavigate();
  const currency = import.meta.env.VITE_CURRENCY
  const [car, setCar] = useState(null);

  useEffect(() => {
    const foundCar = dummyCarData.find((car) => car._id === id);
    setCar(foundCar);
  }, [id]);

  const handlesubmit = async (e)=>{
    e.preventDefault();
  }

  return car ? (
    <div className="px-6 md:px-24 xl:px-32 mt-16">
      {/* Back Button */}
      <button
        className="flex items-center gap-2 mb-6 cursor-pointer text-gray-500"
        onClick={() => navigate(-1)}
      >
        <img
          src={assets.arrow_icon}
          alt="back"
          className="rotate-180 opacity-65"
        />
        Back to all cars
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Left Side */}
        <div className="lg:col-span-2">
          <img
            src={car.image}
            alt={`${car.brand} ${car.model}`}
            className="w-full h-auto md:max-h-[500px] object-cover rounded-xl mb-6 shadow-md"
          />

          <div className="space-y-2">
            <h1 className="text-3xl font-bold">
              {car.brand} {car.model}
            </h1>

            <p className="text-gray-500 text-lg">
              {car.category} • {car.year}
            </p>
          </div>

          <hr className="my-6 border-gray-300" />

          {/* Car Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                icon: assets.users_icon,
                text: `${car.seating_capacity || car.seating_capcity} Seats`,
              },
              {
                icon: assets.fuel_icon,
                text: car.fuel_type || car.fuel,
              },
              {
                icon: assets.location_icon,
                text: car.transmission || car.trasmission,
              },
              {
                icon: assets.car_icon,
                text: car.category,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center bg-light p-4 rounded-lg"
              >
                <img
                  src={item.icon}
                  alt=""
                  className="h-5 mb-2"
                />
                <span className="text-sm text-gray-600">
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="mt-8">
            <h2 className="text-xl font-medium mb-3">Description</h2>

            <p className="text-gray-500">
              {car.description}
            </p>
          </div>

          {/* Features */}
          <div className="mt-8">
            <h2 className="text-xl font-medium mb-3">Features</h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "360 Camera",
                "Bluetooth",
                "GPS Navigation",
                "Heated Seats",
                "Rear View Camera",
                "Air Conditioning",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-center text-gray-500"
                >
                  <img
                    src={assets.check_icon}
                    alt=""
                    className="h-4 mr-2"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side - Booking Form */}
          <form action="" onSubmit={handlesubmit} className="shadow-lg h-max sticky  top-18 rounded-xl p-6 space-y-6 text-gray-500">

            <p className="flex items-center justify-center text-2xl  gray-800 font-semibold">{currency}{car.pricePerDay}
              <span className=" font-normal text-base text-gray-400">Per day</span></p>
              <hr className=" border-borderColor my-6"/>
              <div className="flex flex-col-2 gap-2">
                <label htmlFor="pickup-date">PickUp Date</label>
                <input type="date" className="border-borderColor border px-3 py-2 rounde-lg " required id ="pickup-date" min={new Date().toISOString().split("T"[0])} />
              </div>
               <div className="flex flex-col-2 gap-2">
                <label htmlFor="pickup-date">Return Date</label>
                <input type="date" className="border-borderColor border px-3 py-2 rounde-lg " required id ="return-date" min={new Date().toISOString().split("T"[0])} />
              </div>
              <button className=" w-full bg-primary hover:bg-primary-dull transition-all py-3 font-medium text-white rounded-xl cursor-pointer">Book Now</button>
              <p className="text-sm text-center">No credit Card to reserve</p>
          </form>
      </div>
    </div>
  ) : (
    <Loader />
  );
}

export default CarDeatils;