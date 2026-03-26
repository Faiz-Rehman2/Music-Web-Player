import React from 'react';
import Player from '../components/Player';
import { useSelector } from 'react-redux';
import Card from '../components/Card';

function Playlist() {
  let songs = useSelector(state => state.playlist);

  return (
    <div className="w-full h-screen bg-black flex flex-col items-center text-white">

      <Player />
      {
        songs.length > 0 ? <> 
      <h1 className="w-full text-gray-600 text-center pt-[20px] md:pt-[100px] text-2xl font-semibold">
        Playlist
      </h1>

      <div className="w-full flex flex-col items-center gap-5 p-5 overflow-y-auto h-full pb-[200px] md:pb-[100px]">
        {songs.map((song, index) => (
          <Card 
            key={index} 
            name={song.name} 
            image={song.image} 
            singer={song.singer} 
            songIndex={song.songIndex} 
          />
        ))}
      </div>
        </> :
        <div className=' text-gray-600 text-3xl pt-[250px] md:pt-[300px]'>
            No Songs In Playlist
        </div>
      }
    </div>
  );
}

export default Playlist;
