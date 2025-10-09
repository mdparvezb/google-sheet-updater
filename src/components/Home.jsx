import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="w-full h-full mt-20 flex flex-col justify-center items-center">
      <div className="w-full h-full flex flex-col items-center justify-center gap-4">
        <Link
          to={"/row"}
          className="w-60 text-center py-4 rounded-full font-bold tracking-wider text-[#0f172a] bg-[#38bdf8]"
        >
          Row Hygiene
        </Link>
        <Link
          to={"/furniture"}
          className="w-60 text-center py-4 rounded-full font-bold tracking-wider text-black bg-[#0284c7]"
        >
          Rehome Furniture
        </Link>
        <Link
          to={"/ajs"}
          className="w-60 text-center py-4 rounded-full font-bold tracking-wider text-black bg-slate-200"
        >
          Ajs Wahla
        </Link>
        <Link
          to={"/expenditure"}
          className="w-60 text-center py-4 rounded-full font-bold tracking-wider text-black bg-slate-200"
        >
          Expenditure
        </Link>
      </div>
    </div>
  );
};

export default Home;
