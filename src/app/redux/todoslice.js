'use client'
import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState={
    todos:[]
}

const slice=createSlice({
    name:"adtodos",
    initialState,
    reducers:{
        
        addtodos(state,action){
            const data={
            id:nanoid(),
            name:action.payload
            }
         state.todos.push(data)
        }
     
    }

})
export const {addtodos}=slice.actions
export default slice.reducer