'use client'
import { useDispatch, useSelector } from "react-redux"
import { removeUser } from "../redux/slice";

export default function DisplayUser(){
    const userdata=useSelector((data)=>data.UserData.users);
    const dispatch=useDispatch();


    return(
        <div className="display-user"><h3>User List</h3>
        {
            userdata.map((item)=>(<div  key={item.id} className="user-item">
                <span >{item.name}</span>
                <button onClick={()=>dispatch(removeUser(item.id))}>Remove</button>
            </div>
            ))
        }
        </div>

    )
}