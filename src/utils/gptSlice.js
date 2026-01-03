import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice(
    {
        name: "gpt",
        initialState: {
            showGptSearch: false,
            
            searchedMovies: [],
        },
        reducers: {
            setShowGptSearch: (state) => {
                state.showGptSearch = !state.showGptSearch;
            },
            setSearchedMovies: (state, action) => {
                state.searchedMovies = action.payload;
            },
            
            removeSearchedMovies: (state) => {
                state.searchedMovies = [];
            }
        },
    }
)

export const { setShowGptSearch, setSearchedMovies, removeSearchedMovies } = gptSlice.actions;

export default gptSlice.reducer;