import React from 'react'

const Child = ({handleText})=>{

    const updateText=()=>{
        handleText("This is child data");
    }
    return(
        <div>
            <button className='btn btn-primary' onClick={updateText}>Update Text</button>
        </div>
    )
}

export default Child;
