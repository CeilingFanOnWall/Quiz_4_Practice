import { configureStore } from '@reduxjs/toolkit';
import { productListReducer } from './reducers/productsReducers';

const reducer = ({
    productList: productListReducer,
})

const initialState = {

}

const store = configureStore({
    reducer,
    initialState,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

export default store;