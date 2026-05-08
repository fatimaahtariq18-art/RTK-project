import { configureStore } from "@reduxjs/toolkit"
import userreducers from "./slice";
import todosredusers from "./todoslice";
export const store=configureStore({
   reducer:{
         UserData:userreducers,
         todosData:todosredusers
   }
})