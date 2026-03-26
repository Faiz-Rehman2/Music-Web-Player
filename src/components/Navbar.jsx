import React from "react";
import { Link } from "react-router-dom";
import { TiHome } from "react-icons/ti";
import { CiSearch } from "react-icons/ci";
import { SlPlaylist } from "react-icons/sl";
import { IoMdHeart } from "react-icons/io";

function Navbar() {
  return (
    <div className="w-full h-22 flex justify-center items-center bg-black text-white font-semibold gap-12 md:gap-12 fixed md:top-0 bottom-0 z-30">
      <Link to={"/"}  className="flex justify-center items-center flex-col gap-2 hover:text-gray-300">
        Home
        <TiHome className="text-2xl" />
      </Link>
      <Link to={"/search"} className="flex justify-center items-center flex-col gap-2 hover:text-gray-300">
        Search
        <CiSearch  className="text-2xl" />
      </Link>
      <Link to={"/playlist"} className="flex justify-center items-center flex-col gap-2 hover:text-gray-300">
        Playlist
        <SlPlaylist  className="text-2xl" />
      </Link>
      <Link to={"/liked"} className="flex justify-center items-center flex-col gap-2 hover:text-gray-300">
        Liked
        <IoMdHeart  className="text-2xl" />
      </Link>
    </div>
  );
}

export default Navbar;
