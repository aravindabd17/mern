import { useCallback, useMemo, useState } from "react";

const Expensive = () => {
  const numbers=[1,2,3,4];
  const [count,setCount]=useState(0);
  const total=useMemo(()=>{
    console.log("use memo calling");
    return numbers.reduce((a,b)=>a+b,0);
  },[numbers]);
  const handleClick=useCallback(()=>{
    setCount(count+1);
  },[]);
  return (
    <div className="container mt-5">
        <p>total:{total}</p>
        <p>{count}</p>
        <button onClick={handleClick}>increase</button>
    </div>
  )
}

export default Expensive;
