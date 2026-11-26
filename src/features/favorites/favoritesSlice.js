
import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: { items: [] },

  reducers: {
    addFavorite: (state, action) => {
      const exists = state.items.some(
        (book) => book.id === action.payload.id
      );

      if (!exists) {
        state.items.push(action.payload);
      }
    },

    removeFavorite: (state, action) => {
      state.items = state.items.filter(
        (book) => book.id !== action.payload
      );
    }
  }
});

export const { addFavorite, removeFavorite } =
  favoritesSlice.actions;

export const selectFavorites = (state) => state.favorites.items ?? [];

export default favoritesSlice.reducer;

