import { useState } from "react";
export let useCounter=(initialValue=0)=>
{
    let[count,setCount]=useState(initialValue)
    let increment=()=>setCount(count+1)
    let decrement=()=>setCount(count-1)
    let Reset=()=>setCount(initialValue)
    return [count,increment,decrement,Reset]
}
