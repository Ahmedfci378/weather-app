import {configureStore} from "@reduxjs/toolkit"
import weatherApiSlice from "../Slices/ApiSlice"

export const store= configureStore({
    reducer:{
        weather:weatherApiSlice,
    }
    
});