import React, { useState } from 'react'

export const Example5 = () => {
    const [obj,setObj]=useState({a:0,b:0})
    const [kq,setKq]=useState(0)
    const  handle_calc = (x)=>{
        setKq(eval(obj.a+x+obj.b))
    }
  return (
    <div>
        <h1>Student information</h1>
        <p>Kq: {kq}</p>
        <form>
            <input placeholder='Enter a' value={obj.a} 
            onChange={(e)=>setObj({...obj,a:e.target.value})}
            /><br/>
            <input placeholder='Enter b' value={obj.b}
            onChange={(e)=>setObj({...obj,b:e.target.value})}
            
            /><br/>
        </form>
        <button onClick={()=>handle_calc('+')}>+</button>
         <button onClick={()=>handle_calc('-')}>-</button>
          <button onClick={()=>handle_calc('*')}>x</button>
           <button onClick={()=>handle_calc('/')}>/</button>
    </div>
  )
}
