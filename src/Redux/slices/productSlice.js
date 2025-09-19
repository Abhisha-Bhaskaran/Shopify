import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";



export const fetchProducts= createAsyncThunk('products,fetchProducts',async()=>{
    const result=await axios.get('https://dummyjson.com/products')
    localStorage.setItem("products",JSON.stringify(result.data.products))
    return result.data.products
})

// { type:"products/fetctproducts/pending"}
// { type:"products/fetctproducts/fullfilled",payload:data}
// { type:"products/fetctproducts/reject",error:}

const productSlice=createSlice({
    name:"products",
    initialState:{
        allProduct:[],
        dummyAllProducts:[],
        loading:false,
        error:""
        

    },
    reducers:{
        searchProduct:(state,action)=>{
            state.allProduct=state.dummyAllProducts.filter(pro=>pro.title.lowerCase().includes(action.payload))
        }

    },
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.fulfilled,(state,action)=>{
           
            state.allProduct=action.payload
            state.dummyAllProducts=action.payload
            state.loading=false
            state.error=""
        })
          builder.addCase(fetchProducts.rejected,(state,action)=>{
           
            state.allProduct=[]
            state.loading=false
            state.error="API call Failed"
        })
          builder.addCase(fetchProducts.pending,(state,action)=>{
           
            state.allProduct=[],
            
            state.loading=true
            state.error=""
        })



    },
})
export const {searchProduct} =productSlice.actions
export default productSlice.reducer