import React, { useEffect, useState } from "react";
import { dummyMyBookingsData } from "../../assets/Assets/assets";
import Tittleowner from "../../Components/Tittle";

function ManageBooking() {
  const [booking, setBooking] = useState([]);
  const currency = import.meta.env.VITE_CURRENCY;

  const fetchOwnerBookings = async () => {
    setBooking(dummyMyBookingsData);
  };

  useEffect(() => {
    fetchOwnerBookings();
  }, []);

  return (
    <div className="px-4 pt-10 w-full">
      {/* Title */}
      <Tittleowner
        title="Manage Booking"
        subTitle="Track all customer bookings, approve or cancel requests, and manage booking status."
      />

      <div className="max-w-3xl w-full rounded-md overflow-hidden mt-6 border border-borderColor">
        <table className="w-full border-collapse text-left text-sm text-gray-600">
          <thead className="text-gray-500">
            <tr>
              <th className="font-medium p-3">Car</th>
              <th className="font-medium p-3 max-md:hidden">Date Range</th>
              <th className="font-medium p-3">Total</th>
              <th className="font-medium p-3 max-md:hidden">Payment</th>
              <th className="font-medium p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {booking.map((item, index) => (
              <tr
                key={item._id || index}
                className="border-t border-borderColor text-gray-500"
              >
                <td className="p-3 flex items-center gap-3">
                  <img
                    src={item.car.image}
                    alt={`${item.car.brand} ${item.car.model}`}
                    className="w-12 h-12 aspect-square rounded-md object-cover"
                  />

                  <p className="font-medium">
                    {item.car.brand} {item.car.model}
                  </p>
                </td>

                <td className="p-3 max-md:hidden">
                  {item.pickupDate.split("T")[0]}{" "}
                  to{" "}
                  {item.returnDate.split("T")[0]}
                </td>

                <td className="p-3">
                  {currency}
                  {item.price}
                </td>

                <td className="p-3 max-md:hidden">
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-xs">
                    Offline
                  </span>
                </td>

                <td className="p-3">
                  {item.status === "pending" ? (
                    <select
                      value={item.status}
                      className="px-2 py-1.5 text-gray-500 border border-borderColor rounded-md outline-none"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  ) : (
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        item.status === "confirmed"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {item.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageBooking;