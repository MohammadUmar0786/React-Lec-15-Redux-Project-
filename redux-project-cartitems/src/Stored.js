import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "./Slice1";

// Store creation with help of configureStore
const stores = configureStore({
    // store use slicer's reducer which imported as "CartReducer" name. (Can give any anme to default one reducer jo use hota hi store mein)
    reducer:{
        // need slice name:slice reducer name
        Slice1:CartReducer
    }
})

export default stores;