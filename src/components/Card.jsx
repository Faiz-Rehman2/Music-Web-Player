import React, { useContext } from 'react'
import { MdPlaylistAdd } from "react-icons/md";
import { GoHeart } from "react-icons/go";
import { songsData } from '../songs';
import { dataContext } from '../context/userContext';
import { useDispatch, useSelector } from 'react-redux';
import { addSong, removeSong } from '../redux/PlaylistSlice';
import { toast } from 'react-toastify';
import { MdOutlinePlaylistRemove } from "react-icons/md";
import { addLiked, removeLiked } from '../redux/LikedSlice';
import { GoHeartFill } from "react-icons/go";

function Card({name,image,singer,songIndex}) {
  let {playSong,index,setIndex} = useContext(dataContext);
  let dispatch = useDispatch();
  let gaana = useSelector((state) => state.playlist);
  const songExistInPlaylist = gaana.some((song) => song.songIndex === songIndex);

  let likedSong = useSelector((state) => state.liked);
  const songExistInLiked = likedSong.some((song) => song.songIndex === songIndex);
   
  function handlerAddSong() {
    dispatch(addSong({ name, image, singer, songIndex }));
    toast.success("Song added to Playlist!");
  }

  function handlerLikedSong() {
    dispatch(addLiked({ name, image, singer, songIndex }));
    toast.success("Song added to Liked!");
  }

  function handlerRemoveSong() {
    dispatch(removeSong(songIndex));
    toast.error("Song removed from Playlist!");
  }

  function handlerLikedRemove() {
    dispatch(removeLiked(songIndex));
    toast.error("Song removed from Liked!");
  }

  return (
    <div className='w-[90%] h-90px] md:h-[100px] bg-gray-800 rounded-lg p-[5px] md:p-[7]6px] flex items-center hover:bg-gray-600 transition-all'>
       {/* left */}
       <div className='flex justify-start items-center gap-[20px] w-[70%] h-[100%]'
       onClick={() =>{ 
          setIndex(songIndex) 
          playSong()
            }}>
            <div>
                <img src={image} alt="" className='w-[60px] max-h-[60px] md:max-h-[90px] md:w-[90px] rounded-lg' />
            </div>
            <div>
                <div className='font-semibold text-[1em] md:text-[1.1em] cursor-pointer'>{name}</div>
                <div className='text-[0.7em] md:text-[0.8em] text-gray-400 cursor-pointer'>{singer}</div>
            </div>
       </div>
       {/* right */}
       <div className='flex justify-center items-center gap-[20px] w-[30%] h-[100%]'>
        {
          !songExistInPlaylist && (<div onClick={handlerAddSong}>
            <MdPlaylistAdd className='text-[1.2em] md:text-[1.4em] cursor-pointer'/>
            </div>)
        }
        {
          songExistInPlaylist && (<div onClick={handlerRemoveSong}>
            <MdOutlinePlaylistRemove className='text-[1.2em] md:text-[1.4em]  cursor-pointer'/>
            </div>)
        }
           
        {
          !songExistInLiked && (<div onClick={handlerLikedSong}>
            <GoHeart className='text-[1.2em] md:text-[1.3em] cursor-pointer'/>
            </div>)
        }
          {
          songExistInLiked && (<div onClick={handlerLikedRemove}>
            <GoHeartFill className='text-[1.2em] md:text-[1.4em]  cursor-pointer'/>
            </div>)
        }
           
       </div>
    </div>
  )
}

export default Card;