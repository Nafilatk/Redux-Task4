import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "./counterSlice";

export default function Counter(){
    const value= useSelector((state)=>state.counter.value)
    const dispatch= useDispatch()
     return(
        <div style={{ padding: 20 }}>
            <h2>value:{value}</h2>
            <button onClick={()=>dispatch(increment())}>+</button>
            <button onClick={()=>dispatch(decrement())}>-</button>
            <button onClick={()=>dispatch(reset())}>reset</button>

        </div>
     )
}