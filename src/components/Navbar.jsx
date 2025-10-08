import React, { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      <div className="w-full h-14 md:h-24 bg-green-700 flex flex-col justify-center">
        <div className=" flex justify-center relative">
         <a href="/"><h1 className="text-white font-bold text-2xl text-center justify-center">
            Sheet Updater
          </h1></a>
          <GiHamburgerMenu
            onClick={() => setMobileMenu(!mobileMenu)}
            size={25}
            className="block md:hidden text-white absolute top-1 left-4"
          />
        </div>
        {/* Desktop Menu */}
        <div className="hidden md:flex justify-center mt-2">
          <nav className="flex items-center gap-6 text-white">
            <Link to={"/row"} className="hover:text-orange-600">
              Row Hygiene
            </Link>
            <Link to={"/furniture"} className="hover:text-orange-600">
              Rehome Furniture
            </Link>
            <Link to={"/ajs"} className="hover:text-orange-600">
              Ajs Wahla
            </Link>
            <Link to={"/expenditure"} className="hover:text-orange-600">
              Expenditure
            </Link>
          </nav>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {mobileMenu && (
        <div className="w-full  bg-[green] transition-all duration-300">
          <nav className="flex flex-col justify-cente gap-2 text-white">
            <Link
              to={"/"}
              onClick={() => setMobileMenu(false)}
              className="hover:text-orange-600 border-b-1 pl-6 py-4"
            >
              Home
            </Link>

            <Link
              to={"/row"}
              onClick={() => setMobileMenu(false)}
              className="hover:text-orange-600 border-b-1 pl-6 py-4"
            >
              Row Hygiene
            </Link>
            <Link
              to={"/furniture"}
              onClick={() => setMobileMenu(false)}
              className="hover:text-orange-600 border-b-1 pl-6 py-4"
            >
              Rehome Furniture
            </Link>
            <Link
              to={"/ajs"}
              onClick={() => setMobileMenu(false)}
              className="hover:text-orange-600 border-b-1 pl-6 py-4"
            >
              Ajs Wahla
            </Link>
            <Link
              to={"/expenditure"}
              onClick={() => setMobileMenu(false)}
              className="hover:text-orange-600 pl-6 border-b-1 py-4"
            >
              Expenditure
            </Link>
          </nav>
        </div>
      )}
    </>
  );
};

export default Navbar;
