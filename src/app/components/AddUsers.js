'use client'
import { useState } from "react"
import { addUser } from "../redux/slice"
import { useDispatch } from "react-redux"
import Link from "next/link"

export default function AddUser(){
    const[name,setname]=useState("")
    const dispatch=useDispatch()
    const userdispatch=()=>{
       dispatch(addUser(name))
    }
    return( <div className="add-user"><h3>User List</h3>
        <input className="add-user-input"  
        onChange={(e)=>setname(e.target.value)} type="text" placeholder="Add new User"></input>
        <button onClick={userdispatch} className="add-user-btn">Add User</button>
        <Link href="/removeuser">Remove User</Link>
        </div>
    )
}