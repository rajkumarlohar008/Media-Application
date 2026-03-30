import searchReducer from './features/searchSlice'
import collectionReducer from './features/collectionSlice'

import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    search:searchReducer,
    collection:collectionReducer
  }
});