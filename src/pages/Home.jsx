import React, { useContext, useEffect, useState } from "react";
import { songsData } from "../songs";
import musicImage from "../assets/musicanim.webp";
import { MdSkipPrevious } from "react-icons/md";
import { IoPlayCircle } from "react-icons/io5";
import { IoPauseCircle } from "react-icons/io5";
import { MdKeyboardArrowDown } from "react-icons/md";
import { MdSkipNext } from "react-icons/md";
import { dataContext } from "../context/userContext";
import Card from "../components/Card";
import Player from "../components/Player";

function Home() {

  useEffect(() => {
    const updateProgress = () =>{
      let duration = audioRef.current.duration;
      let currentTime = audioRef.current.currentTime;
      let progressPercentage = (currentTime / duration) * 100;
      setRange(progressPercentage);
    }
    audioRef.current.addEventListener("timeupdate",updateProgress)
  });

  let {audioRef,playingSong,playSong,pauseSong,nextSong,index,setIndex,prevSong} = useContext(dataContext);
  const [range, setRange] = useState(0);
  const [arrow, setArrow] = useState(false);
  
  function handleRange(event) {
    let newRange = event.target.value;
    setRange(newRange);

   let duration = audioRef.current.duration;
   audioRef.current.currentTime = (duration * newRange) / 100;
   console.log(audioRef.current.currentTime);
   
  }

  return (
    <div className="w-full h-screen bg-black text-white flex relative overflow-hidden">
      <MdKeyboardArrowDown className={`absolute text-white text-2xl top-[35px] left-[30px] md:hidden cursor-pointer ${arrow ? "rotate-[-90deg]" : null}`} onClick={()=>setArrow(prev => !prev)}/>
      {
        !arrow ? <>
      <div className="w-full  md:w-[50%] h-full flex justify-start items-center flex-col pt-[30px] md:pt-[120px] text-white gap-5">
        <h1 className="font-semibold text-xl">Now Playing</h1>
        <div className="w-[80%] max-w-[270px] h-[250px] object-fill rounded-md overflow-hidden relative">
          <img src={songsData[index].image} alt="songs-image" className="w-[100%] h-[100%]" />

          {
            playingSong && (<div className="w-full h-full bg-black absolute top-0 opacity-[0.5] flex justify-center items-center">
            <img src={musicImage} alt="music-play-image" className="w-[50%]" />
          </div>)
          }

        </div>
        <div className="flex justify-center items-center flex-col">
          <div className="text-[20px] font-semibold">{songsData[index].name}</div>
          <div className="text-[13px] text-slate-400">
            {songsData[index].singer}
          </div>
        </div>
        <div>
          <input type="range" className="w-[280px] md:w-[350px] h-[7px]" 
          onChange={handleRange} value={range} />
        </div>
        <div className="flex justify-center items-center gap-5">
          <MdSkipPrevious className="text-2xl cursor-pointer hover:text-slate-400"
          onClick={()=>prevSong()} />
          {
            ! playingSong ? 
          (<div>
            <IoPlayCircle className="text-5xl cursor-pointer hover:text-slate-400"
             onClick={()=>playSong()} />
          </div>)
          : 
          (<div>
            <IoPauseCircle className="text-5xl cursor-pointer hover:text-slate-400" onClick={()=>pauseSong()}/>
          </div>)
          }
          
          <MdSkipNext className="text-2xl cursor-pointer hover:text-slate-400"
           onClick={()=>nextSong()} />
        </div>
      </div>
      <div className="w-[100%] md:w-[50%] h-full hidden md:flex flex-col gap-5 pt-[110px] overflow-auto pb-[20px]">
        {
          songsData.map( song => <Card name={song.name} image={song.image} singer={song.singer} songIndex={song.id - 1}/> )
        }
       
      </div>
      </> 
      : 
      <div className="w-[100%] md:w-[50%] h-[60%] flex items-center flex-col gap-5 mt-[90px] overflow-auto relative">
        <Player />
        {
          songsData.map( song => <Card name={song.name} image={song.image} singer={song.singer} songIndex={song.id - 1}/> )
        }
       
      </div>
      }
    </div>
  );
}

export default Home;
