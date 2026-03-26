import React, { useContext } from "react";
import { songsData } from "../songs";
import { IoPlayCircle } from "react-icons/io5";
import { IoPauseCircle } from "react-icons/io5";
import { dataContext } from "../context/userContext";

function Player() {
  const {playingSong,playSong,pauseSong,index} = useContext(dataContext);
  return (
    <div className="w-[97%] md:w-[60%] h-[80px] md:h-[90px] bg-white text-black fixed bottom-[75px] md:bottom-0 rounded-t-[30px] shadow-lg flex md:items-center md:justify-center">
      <div className="flex justify-start items-start gap-[20px] w-[80%] h-[100%] pl-[30px] md:pl-0 pt-[3px] ">
        <div className="md:pt-1">
          <img
            src={songsData[index].image}
            alt=""
            className="w-[60px] max-h-[60px] md:max-h-[80px] md:w-[80px] rounded-lg"
          />
        </div>
        <div className="pt-1 md:pt-5">
          <div className="text-black font-semibold text-[1.1em] md:text-[1.1em] cursor-pointer">
            {songsData[index].name}
          </div>
          <div className="text-[0.8em] md:text-[0.8em] text-gray-700 cursor-pointer">
            {songsData[index].singer}
          </div>
        </div>
      </div>
      <div className="pt-2">
      {!playingSong ? (
        <div>
          <IoPlayCircle
            className="text-5xl cursor-pointer hover:text-slate-500"
            onClick={() => playSong()}
          />
        </div>
      ) : (
        <div>
          <IoPauseCircle
            className="text-5xl cursor-pointer hover:text-slate-500"
            onClick={() => pauseSong()}
          />
        </div>
      )}
      </div>
    </div>
  );
}

export default Player;
