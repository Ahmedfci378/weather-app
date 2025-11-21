import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const fetchWeather=createAsyncThunk("weatherApi",async()=>{

const response=await axios.get("https://api.openweathermap.org/data/2.5/weather?lat=26.8206&lon=30.8025&appid=f7834b4ca69607e47c13066096cf966f")
    return response.data;
})

const weatherApiSlice=createSlice({
    name:"weatherApi",
    initialState:{
     result:"empty",
     weather:{},
     isLoading:false,
    },
    reducers:{
        // changeResult:(state,action)=>{
        //     console.log("dispatched");
        //     state.result="changed"
        // },
    },
    extraReducers(builder){
    builder.addCase(fetchWeather.pending,(state,action)=>{
        state.isLoading=true;
    })
    builder.addCase(fetchWeather.fulfilled,(state,action)=>{
        state.isLoading=false;
    })

    }
})
// export {} =weatherApiSlice.actions;
export {fetchWeather};
export default weatherApiSlice.reducer;