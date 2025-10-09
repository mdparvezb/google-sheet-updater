import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="w-full h-full mt-20 flex flex-col justify-center items-center">
      <div className="w-full h-full flex flex-col items-center justify-center gap-4">
        <Link
          to={"/row"}
          className="w-60 text-center py-4 rounded-full font-bold tracking-wider text-[white] bg-[green]"
        >
          Row Hygiene
        </Link>
        <Link
          to={"/furniture"}
          className="w-60 text-center py-4 rounded-full font-bold tracking-wider text-white bg-[purple]"
        >
          Rehome Furniture
        </Link>
        <Link
          to={"/ajs"}
          className="w-60 text-center py-4 rounded-full font-bold tracking-wider text-white bg-orange-600"
        >
          Ajs Wahla
        </Link>
        <Link
          to={"/expenditure"}
          className="w-60 text-center py-4 rounded-full font-bold tracking-wider text-white bg-red-800"
        >
          Expenditure
        </Link>
      </div>
    </div>
  );
};

export default Home;
