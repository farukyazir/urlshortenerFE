import { configureStore } from "@reduxjs/toolkit";
import urlReducer from "../reducSlice/urlSlice";
import authReducer from "../reducSlice/authSlice"

const store =configureStore({
    reducer:{
        url:urlReducer,
        auth:authReducer
    }
})
export default store