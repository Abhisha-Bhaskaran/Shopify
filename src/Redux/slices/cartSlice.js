import { createSlice } from "@reduxjs/toolkit";

const addToCartSlice = createSlice({
    name: `cart`,
    initialState: [],
    reducers: {
        addToCart: (state, action) => {
            const existingProduct = state.find(pro => pro.id == action.payload.id)
            if (existingProduct) {
                const remainingproduct = state.filter(pro => pro.id != existingProduct.id)
                existingProduct.quantity++
                existingProduct.totalprice = existingProduct.quantity * existingProduct.price

                state = [...remainingproduct, existingProduct]
                alert("product quantity incremented")
            }
            else {
                state.push({ ...action.payload, quantity: 1, totalprice: action.payload.price })
            }
        },
        deleteFromCart: (state, action) => {
            return state = state.filter(pro => pro.id != action.payload)
        },
        decrementProQuantity: (state, action) => {
            const existingProduct = state.find(pro => pro.id == action.payload.id)
            if (existingProduct) {
                const remainingproduct = state.filter(pro => pro.id != existingProduct.id)
                existingProduct.quantity--
                existingProduct.totalprice = existingProduct.quantity * existingProduct.price

                state = [...remainingproduct, existingProduct]

            }


        },
        incrementProQuantity: (state, action) => {

            const existingProduct = state.find(pro => pro.id == action.payload.id)
            if (existingProduct) {
                const remainingproduct = state.filter(pro => pro.id != existingProduct.id)
                existingProduct.quantity++
                existingProduct.totalprice = existingProduct.quantity * existingProduct.price

                state = [...remainingproduct, existingProduct]

            }
        },
        emptyCart: (state, action) => {
            return []
        }
       

        
    }
})
export const { addToCart, deleteFromCart, incrementProQuantity, decrementProQuantity, emptyCart,totalPrice } = addToCartSlice.actions
export default addToCartSlice.reducer