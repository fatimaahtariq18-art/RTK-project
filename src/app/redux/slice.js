'use client'
import { createSlice,current,nanoid } from "@reduxjs/toolkit";

const initialState={
    users:JSON.parse(localStorage.getItem("users"))?
    JSON.parse(localStorage.getItem("users")):[]
}
const Slice=createSlice({
    name:"adduser",
    initialState,
    reducers:{
        addUser:(state,action)=>{
            const data={
                id:nanoid(),
                name:action.payload
            }
            state.users.push(data);
            let userdata=JSON.stringify(data);
            localStorage.setItem("users",userdata);
        },
        removeUser:(state,action)=>{
           console.log(action);
           const user=state.users.filter((u)=> u.id!=action.payload)
            state.users=user;
            let u=JSON.stringify(state.users)
            localStorage.setItem("users",u)
                

        }  
          

    }
});
export const {addUser,removeUser} = Slice.actions
export default Slice.reducer;