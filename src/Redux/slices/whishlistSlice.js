import { createSlice } from "@reduxjs/toolkit";

 const whishlistSlice=createSlice({ 
    name:`whishlist`,
    initialState:[],
    reducers:{
        addToWhishlist:(state,action)=>{
               const existingProduct=state.find(pro=>pro.id==action.payload.id)
               if(existingProduct){
                 alert("product is already in your whishlist");
                 
               }
               else{
                state.push(action.payload)
               }
        },
        deleteFromWhishlist:(state,action)=>{
        return  state=state.filter(pro=>pro.id!=action.payload)
        }
    }
})
export const {addToWhishlist,deleteFromWhishlist} =whishlistSlice.actions
export default whishlistSlice.reducer