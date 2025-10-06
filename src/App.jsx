import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import axios from "axios";

function App() {
  const sheet_link =
    "https://script.google.com/macros/s/AKfycbz83xyKtyK_R1lKTJS5eVZpkn4IG_D17e8H_LZLm27Bh1peEXbl4QEDlLLW9i2L9Q27/exec";

  const [date, setDate] = useState("");
  const [productname, setProductname] = useState("");
  const [qty, setQty] = useState("");
  const [paymentmode, setPaymentmode] = useState("Cash");
  const [purchaseprice, setPurchaseprice] = useState("");
  const [sellingprice, setSellingprice] = useState("");

  const saveDateHandler = async (e) => {
    e.preventDefault();
    const data = {
      Date: date,
      Product_Name: productname,
      QTY: qty,
      Unit_Purchase_Price: purchaseprice,
      Unit_Selling_Price: sellingprice,
      Payment_Mode: paymentmode,
    };
    console.log(data);
    const response = await fetch(sheet_link, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data), // Or formData if not sending JSON
    })
      .then(() => {
        window.alert("Data Saved Successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // console.log(data);

  return (
    <>
      <div className="w-full h-screen flex flex-col item-center bg-gray-100">
        <h1 className="text-2xl font-bold text-center mt-6">
          Business Sheet Updater
        </h1>
        <div className="w-full h-full flex flex-col mt-4 px-10 gap-6">
          {/* Date */}
          <div className="flex flex-col gap-1 w-full">
            <label htmlFor="">Date</label>
            <input
              required
              type="date"
              onChange={(e) => setDate(e.target.value)}
              className="bg-white px-3 py-2 focus:outline-0 w-full"
            />
          </div>
          {/* Product Name */}
          <div className="flex flex-col gap-1">
            <label htmlFor="">Product Name</label>
            <input
              required
              type="text"
              onChange={(e) => setProductname(e.target.value)}
              className="bg-white px-3 py-2 focus:outline-0"
            />
          </div>

          {/* Quantity */}
          <div className="flex flex-col gap-1">
            <label htmlFor="">Quantity</label>
            <input
              type="text"
              required={true}
              onChange={(e) => setQty(e.target.value)}
              className="bg-white px-3 py-2 focus:outline-0"
            />
          </div>

          {/* Unit Purchase Price */}
          <div className="flex flex-col gap-1">
            <label htmlFor="">Unit Purchase Cost</label>
            <input
              required
              type="text"
              onChange={(e) => setPurchaseprice(e.target.value)}
              className="bg-white px-3 py-2 focus:outline-0"
            />
          </div>

          {/* Unit Selling Price */}
          <div className="flex flex-col gap-1">
            <label htmlFor="">Unit Selling Price</label>
            <input
              required
              type="text"
              onChange={(e) => setSellingprice(e.target.value)}
              className="bg-white px-3 py-2 focus:outline-0"
            />
          </div>

          {/* Payment Mode */}
          <div className="flex flex-col gap-1">
            <label htmlFor="">Payment Mode</label>
            <select
              onChange={(e) => setPaymentmode(e.target.value)}
              className="bg-white px-3 py-2 focus:outline-0"
            >
              <option value="Cash">Cash</option>
              <option value="Bank">Bank</option>
            </select>
          </div>
          <div className="flex justify-center">
            <button
              className="px-10 py-3 rounded-md shadow-lg bg-[green] 
          text-white cursor-pointer"
              onClick={saveDateHandler}
            >
              Save Data
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
