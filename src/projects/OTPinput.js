import React, { useState, useRef, useEffect } from 'react';

function OTPinput() {
    const [inputArr, setInputArr] = useState(["", "", "", ""]);
    const refArr = useRef([]);
    useEffect(()=>{
        refArr.current[0]?.focus();
    },[])
    const handleChange=(value, index)=>{
        if(isNaN(value)) return;
        const newState= [...inputArr];
        newState[index]=value.slice(-1);
        setInputArr(newState);
        refArr.current[index+1]?.focus();
    }

    const handleOnKeyDown = (e,index) => {
        if(!e.target.value && e.key==="Backspace"){
            refArr.current[index-1]?.focus();
        }
    }
  return (
    <div style={{alignItems:"center", padding:"50px"}}>
        <div>OTPinput</div>
        {/* <input value={"phani"}/> */}
        {inputArr?.map((input, index)=>{
            return(
                <input 
                    key={index} 
                    type="number" 
                    value={input}
                    ref={(input)=> refArr.current[index]=input}
                    onChange={(e)=> handleChange(e.target.value,index)}
                    onKeyDown={(e)=> handleOnKeyDown(e,index)}
                    style={{width:"50px", height:"50px", textAlign:"center", fontSize:"40px", margin:"10px"}}/>
            )
        })}
    </div>
  )
}

export default OTPinput