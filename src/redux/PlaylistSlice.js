import { createSlice } from '@reduxjs/toolkit'

export const PlaylistSlice = createSlice({
  name: 'playlist',
  initialState: [],
  reducers: {
    addSong: (state,action) => {
        state.push(action.payload);   
    },

    removeSong: (state,action) => {
     return state.filter((song) => (song.songIndex !== action.payload));
    },
 
  },
})

export const { addSong,removeSong } = PlaylistSlice.actions;

export default PlaylistSlice.reducer;