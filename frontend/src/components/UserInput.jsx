import React from 'react'
import {useEffect,useState} from 'react'

const UserInput = () => {
    const [Name,setName]=useState("");
    useEffect(()=>{
        console.log("changing",Name);
    },[Name])
  return (
    <div>
        <h3>UserInput</h3>
        <input
        type="text"
        value={Name}
        onChange={(t)=>{setName(t.target.value)}}
        placeholder="Please enter value"
        />
        <p>welcome {Name}</p>
    </div>
  )
}

export default UserInput