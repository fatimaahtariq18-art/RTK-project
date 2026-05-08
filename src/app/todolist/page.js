'use client'
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addtodos } from "../redux/todoslice"

export default function page(){
     const [todo,settodo] = useState("")
     const dispatch=useDispatch()
     const tododata=useSelector((data)=>data.todosData.todos)
    return(<div>
        <input type="text" placeholder="Add todo" onChange={(e)=>settodo(e.target.value)}></input>
        <button onClick={()=>dispatch(addtodos(todo))} >Add Todo</button>
            <h2>Todos List</h2>
            {
                tododata.map((item)=>
                    <div key={item.id}>
                    <h5>{item.name}</h5>
                    </div>
                )
            }

    </div>)
}