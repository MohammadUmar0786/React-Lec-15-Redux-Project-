import {createSlice} from "@reduxjs/toolkit";

// Create slice using createSlice, It takes 3 things: SliceName, inittial state value with name, reducers fn's
const FoodSlicer = createSlice({
    name:"Slice1",
    initialState:{count:0},
    reducers:{
        addItems: (state)=> {state.count=state.count+1}, // OR can direct write => {state.count++}
        removeItems: (state)=> {state.count=state.count-1}, // can direct write => {OR state.count--}
    }
})

// export slicer reducer which will used in our store
export default FoodSlicer.reducer;

// export reducers fn using ".actions" these fn will used by "FoodCard" component
export const {addItems,removeItems} = FoodSlicer.actions;