import React, { Suspense, useState } from 'react'
import Child from './Child';
const LazyComponent=React.lazy(()=>import("./SecondChild"));

const Parent = () => {
    const [text,setText]=useState("");
    const handleText=(curtext)=>{
        setText(curtext);
    }
  return (
    <div className='container pt-4'>
        <p className='text-muted'>Text is : {text}</p>
        <Child handleText={handleText}/>
        <Suspense fallback={<p>Loading....</p>}>
            <LazyComponent/>
        </Suspense>
    </div>
  )
}

export default Parent
