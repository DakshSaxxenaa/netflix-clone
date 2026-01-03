import { createSlice } from "@reduxjs/toolkit";

const langConfigSlice = createSlice({
    name:"langConfig",
    initialState:{
        selectedLang: "en",},
    reducers:{
        setSelectedLang: (state, action) => {
            state.selectedLang = action.payload;
        },
    }

})

export const { setSelectedLang } = langConfigSlice.actions;
export default langConfigSlice.reducer;