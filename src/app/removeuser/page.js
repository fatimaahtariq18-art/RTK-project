'use client'
import { useDispatch, useSelector } from "react-redux"
import { removeUser } from "../redux/slice";

export default function remove(){
    const user=useSelector((data)=>data.UserData.users);
    const dispatch = useDispatch();
    return(
        <div className="dispaly-user">Remove user page
        {
            user.map((item)=>(
            <div key={item.id} className="user-item">
                <span>{item.name}</span>
                <button onClick={()=>dispatch(removeUser(item.id))}>Delete</button>
            </div>
        ))}
        </div>  
    )
}