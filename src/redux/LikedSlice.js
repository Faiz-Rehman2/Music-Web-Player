import { createSlice } from '@reduxjs/toolkit'

export const LikedSlice = createSlice({
  name: 'liked',
  initialState: [],
  reducers: {
    addLiked: (state,action) => {
        state.push(action.payload);   
    },

    removeLiked: (state,action) => {
     return state.filter((song) => (song.songIndex !== action.payload));
    },
 
  },
})

export const { addLiked,removeLiked } = LikedSlice.actions;

export default LikedSlice.reducer;