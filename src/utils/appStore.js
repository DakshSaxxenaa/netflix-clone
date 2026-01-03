import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import movieReducer from "./movieSlice";
import gptReducer from "./gptSlice";
import langConfigReducer from "./langConfigSlice";
import menuReducer from "./menuSlice";

const appStore = configureStore({
    reducer:{
        user:userReducer,
        movies: movieReducer,
        gpt: gptReducer,
        langConfig: langConfigReducer,
        menu: menuReducer,
    },
})

export default appStore