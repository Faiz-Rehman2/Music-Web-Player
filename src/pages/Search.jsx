import React, { useEffect, useState } from 'react'
import { CiSearch } from "react-icons/ci";
import Player from '../components/Player'
import { songsData } from '../songs';
import Card from '../components/Card';

function Search() {
  const [input, setInput] = useState("");
  const [newList, setnewList] = useState([]);

  useEffect(() => {
   const ans = songsData.filter((song)=> (song.name.toLowerCase().includes(input) || (song.singer.toLowerCase().includes(input)) || song.name.includes(input) || (song.singer.includes(input)) || song.name.toUpperCase().includes(input) || (song.singer.toUpperCase().includes(input))));
   setnewList(ans)
  }, [input]);

  return (
    <div className="w-full h-screen bg-black flex flex-col items-center md:pb-[100px] overflow-hidden text-white">
        <Player />

        <form className='bg-gray-800 w-[80%] md:w-[60%] h-12 rounded-lg flex items-center fixed top-[50px] md:top-[100px] z-20 shadow-lg' onSubmit={(e)=>{
             e.preventDefault();
        }}>
          <div className='pl-3'>
            <CiSearch className='text-gray-400 text-2xl cursor-pointer'/>
          </div>
          <input type="text" placeholder='Search Songs ...' className='w-full h-10 text-xl outline-none text-gray-300 bg-transparent px-2' onChange={(e)=>setInput(e.target.value)} value={input} />
        </form>
        {
          input ? ( <div className='w-full flex flex-col items-center gap-5 mt-[120px] md:mt-[170px] overflow-y-auto'>
          {
           newList.map((song) => (
             <Card key={song.id} name={song.name} image={song.image} singer={song.singer} songIndex={song.id - 1} />
           ))
          }
     </div>) : 
      (<div className=' text-gray-600 text-3xl pt-[250px] md:pt-[350px]'>
          Search Song ...
      </div>)
        }
       
    </div>
  )
}

export default Search;
