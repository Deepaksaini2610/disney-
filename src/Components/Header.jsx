import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const handleAuthentication = () => {
    console.log("Form submitted successfully");
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className="flex justify-between items-center h-[5rem] bg-[#090b13]">
        <div className="flex items-center">
          <div>
          <Link to = "/">  <img
              className="w-[6rem] ml-[2rem]"
              src="src/assets/logo.svg"
              alt="Logo"
            />
            </Link>
          </div>
          <ul className="flex items-center ml-[2rem] sm:none lg:visible">
            <Link to="/Home" className="flex items-center ml-[1rem]">
              <img
                src="src/assets/home-icon.svg"
                alt="Home"
                className="w-[20px] h-[20px] min-w-[20px]"
              />
              <li className="font-bold mt-2 hover:cursor-pointer">Home</li>
            </Link>

            <Link to="/search" className="flex items-center ml-[1rem]">
              <img
                src="src/assets/search-icon.svg"
                alt="Search"
                className="w-[20px] h-[20px] min-w-[20px]"
              />
              <li className="font-bold mt-2 hover:cursor-pointer">Search</li>
            </Link>

            <Link to="/watchlist" className="flex items-center ml-[1rem]">
              <img
                src="../assets/watchlist-icon.svg"
                alt="Watchlist"
                className="w-[20px] h-[20px] min-w-[20px]"
              />
              <li className="font-bold mt-2 hover:cursor-pointer">Watchlist</li>
            </Link>

            <Link to="/originals" className="flex items-center ml-[1rem]">
              <img
                src="../assets/original-icon.svg"
                alt="Originals"
                className="w-[20px] h-[20px] min-w-[20px]"
              />
              <li className="font-bold mt-2 hover:cursor-pointer">Originals</li>
            </Link>

            <Link to="/movies" className="flex items-center ml-[1rem]">
              <img
                src="src/assets/movie-icon.svg"
                alt="Movies"
                className="w-[20px] h-[20px] min-w-[20px]"
              />
              <li className="font-bold mt-2 hover:cursor-pointer">Movies</li>
            </Link>

            <Link to="/series" className="flex items-center ml-[1rem]">
              <img
                src="src/assets/series-icon.svg"
                alt="Series"
                className="w-[20px] h-[20px] min-w-[20px]"
              />
              <li className="font-bold mt-2 hover:cursor-pointer">Series</li>
            </Link>
          </ul>
        </div>
        <button
          onClick={handleAuthentication}
          className="z-[1] mr-[2rem] border-2 w-[7rem] h-[2.5rem] text-center text-xl font-bold"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Header;
