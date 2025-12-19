import React, { useState } from 'react';

const useFetch=(initial=0)=>{
    const [count,setCount]=useState(initial);

    const increment=()=>{
        setCount(count+1);
    }
    const decrement=()=>{
        if(count>=1)
            setCount(count-1);
    }
    const reset=()=>{
        setCount(0);
    }

    return {increment,decrement,reset,count};
}

const CusHook = () => {
    const {increment,decrement,reset,count}=useFetch(4);
  return (
    <div>
        <p>Count : {count}</p>
        <button type='button' onClick={()=>increment()}>Increment</button>
        <button type='button' onClick={()=>decrement()}>Decrement</button>
        <button type='button' onClick={()=>reset()}>Reset</button>
    </div>
  )
}

export default CusHook;
