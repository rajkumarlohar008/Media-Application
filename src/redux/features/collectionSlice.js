import { createSlice } from '@reduxjs/toolkit';
import { toast, Zoom } from 'react-toastify';

let initialState = {
  items: JSON.parse(localStorage.getItem('collection')) || []
};

const collectionSlice = createSlice({
  name: 'collection',
  initialState,
  reducers: {
    addCollection(state, action) {
      const alreadyExist = state.items.find(
        item => item.id === action.payload.id
      );

      if (!alreadyExist) {
        state.items.push(action.payload);
        localStorage.setItem('collection', JSON.stringify(state.items));
      }
    },

    removeCollection(state, action) {
      state.items = state.items.filter(
        item => item.id !== action.payload.id
      );
      localStorage.setItem('collection', JSON.stringify(state.items));
    },

    clearCollection(state) {
      state.items = [];
      localStorage.setItem('collection', JSON.stringify(state.items));
    },

    addTost(state, action) {
      toast.success(action.payload, {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: false,
        closcOnClick: false,
        pauscOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Zoom,
      })
    }
  }
});

// ✅ SELECTOR (correct way)
export const isAlreadyExist = (state, item) =>
  state.collection.items.some(ele => ele.id === item.id);

export const { addCollection, removeCollection, clearCollection, addTost } = collectionSlice.actions;
export default collectionSlice.reducer;