import { useState } from "react";
import { toast } from "react-toastify";

function Expenditure({ setLoading }) {
  const sheet_link = import.meta.env.VITE_SHEET_URL;

  const [date, setDate] = useState("");
  const [expensecategory, setExpensecategory] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentmode, setPaymentmode] = useState("Cash");

  const expenditureSaveHandler = async (e) => {
    e.preventDefault();
    if (!date || !expensecategory || !description || !amount) {
      window.alert("Please enter all the details");
    } else {
      setLoading(true);
      const data = {
        Sheet_Name: "Expenditure",
        Date: date,
        Expense_Category: expensecategory.trim(),
        Description: description.trim(),
        Amount: amount,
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
      setExpensecategory("");
      setDescription("");
      setAmount("");
      setPaymentmode("Cash");
    }
  };

  return (
    <>
      <div className="w-full h-full flex flex-col item-center md:pb-10">
        <h1 className="text-2xl text-white font-bold text-center text-shadow-xs text-shadow-amber-100 mt-6">
          Expenditure Sheet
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
          {/* Expenses Category */}
          <div className="flex flex-col gap-1">
            <label className="text-white">Expenses Category</label>
            <input
              type="text"
              value={expensecategory}
              onChange={(e) => setExpensecategory(e.target.value)}
              className="bg-white/10 tracking-wider text-white border-amber-50 border-1 rounded-full px-6 py-2 focus:outline-0"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1">
            <label className="text-white">Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-white/10 tracking-wider text-white border-amber-50 border-1 rounded-full px-6 py-2 focus:outline-0"
            />
          </div>

          {/* Amount */}
          <div className="flex flex-col gap-1">
            <label className="text-white">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-white/10 tracking-wider text-white border-amber-50 border-1 rounded-full px-6 py-2 focus:outline-0 appearance-none"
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
              className="px-12 py-3 rounded-full shadow-lg bg-red-800 
          text-white cursor-pointer hover:opacity-90"
              onClick={expenditureSaveHandler}
            >
              Save Data
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Expenditure;
