import React, { useState } from 'react'

export const Example4 = () => {
    const [student,setStudent]=useState({name:"",old:0})
  return (
    <div>
        <h1>Student information</h1>
        <p>Name:{student.name} and Old:{student.old}</p>
        <form>
            <input placeholder='Enter your name' value={student.name} 
            onChange={(e)=>{
                if(e.key=="Enter")
                setStudent({...student,name:e.target.value})}}
            /><br/>
            <input placeholder='Enter your old'
            onChange={(e)=>setStudent({...student,old:e.target.value})}
            /><br/>
        </form>
    </div>
  )
}
