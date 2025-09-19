import { configureStore } from "@reduxjs/toolkit";
import productReducer from './slices/productSlice'
import whishlistReducer from './slices/whishlistSlice'
import cartReducer from './slices/cartSlice'


const ShopyStore= configureStore({
    reducer:{
        productReducer:productReducer,
        whishlistReducer:whishlistReducer,
        cartReducer:cartReducer
    }
})
export default ShopyStore