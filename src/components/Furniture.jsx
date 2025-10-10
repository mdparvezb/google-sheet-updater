import { useState } from "react";
import { toast } from "react-toastify";

function Furniture({ setLoading }) {
  const sheet_link = import.meta.env.VITE_SHEET_URL;

  const [date, setDate] = useState("");
  const [productname, setProductname] = useState("");
  const [qty, setQty] = useState("");
  const [paymentmode, setPaymentmode] = useState("Cash");
  const [purchaseprice, setPurchaseprice] = useState("");
  const [sellingprice, setSellingprice] = useState("");

  const furnitureSaveHandler = async (e) => {
    e.preventDefault();
    if (!date || !productname || !qty || !purchaseprice || !sellingprice) {
      window.alert("Please enter all the details");
    } else {
      setLoading(true);
      const data = {
        Sheet_Name: "Rehome Furniture",
        Date: date,
        Product_Name: productname.trim(),
        QTY: qty,
        Unit_Purchase_Price: purchaseprice,
        Unit_Selling_Price: sellingprice,
        Payment_Mode: paymentmode,
      };
      const response = await fetch(sheet_link, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data), // Or formData if not sending JSON
      })
        .then(() => {
          setLoading(false);
          toast("Data Saved Successfully");
        })
        .catch((error) => {
          console.log(error);
        });
      setDate("");
      setProductname("");
      setQty("");
      setPaymentmode("Cash");
      setPurchaseprice("");
      setSellingprice("");
    }
  };

  return (
    <>
      <div className="w-full h-full flex flex-col item-center md:pb-10">
        <h1 className="text-2xl text-white font-bold text-center text-shadow-xs text-shadow-amber-100 mt-6">
          Rehome Furniture Sheet
        </h1>
        <div className="w-full h-full flex flex-col mt-4 px-10 gap-4">
          {/* Date */}
          <div className="flex flex-col gap-1 w-full">
            <label className="text-white">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-white/10 tracking-wider appearance-none className=bg-transparent text-white border-amber-50 border-1 rounded-full px-6 py-2 focus:outline-0"
            />
          </div>
          {/* Product Name */}
          <div className="flex flex-col gap-1">
            <label className="text-white">Product Name</label>
            <input
              type="text"
              value={productname}
              onChange={(e) => setProductname(e.target.value)}
              className="bg-white/10 tracking-wider text-white border-amber-50 border-1 rounded-full px-6 py-2 focus:outline-0"
            />
          </div>

          {/* Quantity */}
          <div className="flex flex-col gap-1">
            <label className="text-white">Quantity</label>
            <input
              type="number"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="appearance-none bg-white/10 tracking-wider text-white border-amber-50 border-1 rounded-full px-6 py-2 focus:outline-0"
            />
          </div>

          {/* Unit Purchase Price */}
          <div className="flex flex-col gap-1">
            <label className="text-white">Unit Purchase Cost</label>
            <input
              required
              type="number"
              value={purchaseprice}
              onChange={(e) => setPurchaseprice(e.target.value)}
              className="appearance-none bg-white/10 tracking-wider text-white border-amber-50 border-1 rounded-full px-6 py-2 focus:outline-0"
            />
          </div>

          {/* Unit Selling Price */}
          <div className="flex flex-col gap-1">
            <label className="text-white">Unit Selling Price</label>
            <input
              required
              type="number"
              value={sellingprice}
              onChange={(e) => setSellingprice(e.target.value)}
              className="appearance-none bg-white/10 tracking-wider text-white border-amber-50 border-1 rounded-full px-6 py-2 focus:outline-0"
            />
          </div>

          {/* Payment Mode */}
          <div className="flex flex-col gap-1">
            <label className="text-white">Payment Mode</label>
            <select
              value={paymentmode}
              onChange={(e) => setPaymentmode(e.target.value)}
              className="bg-white/10 tracking-wider text-white border-amber-50 border-1 rounded-full px-6 py-2 focus:outline-0 appearance-none"
            >
              <option className="text-black" value="Cash">
                Cash
              </option>
              <option className="text-black" value="Bank">
                Bank
              </option>
            </select>
          </div>
          <div className="flex justify-center">
            <button
              className="px-12 py-3 rounded-full shadow-lg bg-[purple] 
          text-white cursor-pointer hover:opacity-90"
              onClick={furnitureSaveHandler}
            >
              Save Data
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Furniture;
