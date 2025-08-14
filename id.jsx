import React,{useState} from "react";
function Count(){
    const[count,setCount]=useState(0);
    const incr=()=>setCount(count+1);
    const decr=()=>setCount(count-1);
    const reset=()=>setCount(0);
    return(
        <div>
        count: {count}
        <button onClick={incr}>incr</button>
        <button onClick={decr}>decr</button>
        <button onClick={reset}>reset</button>
        </div>
    )
};

export default Count;