import React, { useState } from 'react'

function Calculator() {
const [speed,setSpeed]=useState("")
 const[time,setTime]=useState("")
 const[distance,SetDistance]=useState("")
 const result=()=>{
  console.log(speed,time,distance);
  setSpeed(Number(distance)/Number(time))
  setTime(Number(distance)/Number(speed))
  SetDistance(Number(speed)*Number(time))
 }
  return (
    <div>
      <input type="text"onChange={(e)=>SetDistance(e.target.value)}  />
        <input type="text"onChange={(e)=>setTime(e.target.value)} />
       <button onClick={result}>Calculate</button>
      <h4> the speeed is {speed}</h4>
      <h4> the time is {time}</h4>
      <h4> the distance is {distance}</h4>
      </div>
  )
}

export default Calculator
