import React, { useEffect, useState } from "react";
import { assets, dummyCarData } from "../../assets/Assets/assets";
import Tittleowner from "../../Components/Tittle";

function ManageCar() {
  const [cars, setcars] = useState([])
  const currency = import.meta.env.VITE_CURRENCY;

  const fetchOwnerCars = async ()=>{
    setcars(dummyCarData)
  }

  useEffect(()=>{
    fetchOwnerCars()
  },[])
  return (
    <div className="px-4 pt-10 w-full">
       {/* tittle */}
       <Tittleowner title="Manage Cars" subTitle="View all listed cars , update their details , Our remove them from boooking  platform"/>
       <div className="max-w-3xl full rounded-md overflow-hidden mt-6 border border-borderColor">
         <table className="w-full border-collapse text-left text-sm text-gray-600">
          <thead className=" text-gray-500">
            <tr>
              <th className="font-medium p-3"> Car</th>
                   <th className="font-medium max-md:hidden p-3"> Category</th>
                        <th className="font-medium p-3"> Price</th>
                             <th className="font-medium max-md:hidden  p-3"> Status </th>
                                  <th className="font-medium p-3"> Actions</th>
            </tr>
          </thead>
          <tbody className="">
            {cars.map((car, index)=>(
              <tr key={ index} className="border-t border border-borderColor">
               <td className="p-3 flex items-center gap-3">
                <img src={car.image} alt="" className="aspect-square w-12 h-12 rounded-md object-cover" />
                <div className="max-md:hidden ">
                  <p className="font-medium">{car.brand}{car.model}</p>
                  <p className="text-xs text-gray-500">{car.seat_capacity}. {car.transmission}</p>
                </div>
               </td>
               <td className="p-3 max-md:hidden">{car.category}</td>
               <td className="p-3">{currency}{car.pricePerDay}/day</td>
                <td>
                  <span className={`px-3 py-1 rounded-full text-xs ${car.isAvailable ? "bg-green-100 text-green-500":"bg-red-100 text-red-500"}`}>
                    {car.isAvailable ? "Avialable":"UnAvailable"}
                  </span>
                </td>
                <td className="flex items-center  p-3">
                  <img src={car.isAvailable ? assets.eye_close_icon : assets.eye_icon} alt="" className=" cursor-pointer" />
                  <img src= {assets.delete_icon} alt="" className=" cursor-pointer" />
                </td>
              </tr>
            ))}
          </tbody>
         </table>
       </div>
    </div>
  );
}

export default ManageCar;

