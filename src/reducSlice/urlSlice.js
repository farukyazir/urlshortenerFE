import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    originalUrl:"",
    shortUrl:"",
    loading:"false"
}
const urlSlice = createSlice({
    name:"url",
    initialState,
    reducers:{
        setOriginalUrl:(state,action)=>{
            state.originalUrl= action.payload

        },
        setShortUrl:(state,action)=>{
            state.shortUrl=action.payload
        },
        setLoading:(state,action)=>{
            state.loading=action.payload
        }
    }
})

export const {setOriginalUrl,setShortUrl,setLoading}= urlSlice.actions
export default urlSlice.reducer