import React, { useCallback, useState } from 'react'

function App() {
  const [length,setlength] =useState(8)
  const[numallow,setnumallow] = useState(false)
  const [charallow,setcharallow] = useState(false)
  const[pass,setpass] = useState("")

  const passgenerator = useCallback(()=>{
    let pass =""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrustuvwxyz"


    if(numallow) str+= ("0123456789")
      if(charallow) str+="!@#$%%^&*()_+:~"


  for(let i = 1;i<=array.length;i++){
    let char = Math.floor(Math.random()*str.length+1)
pass = str.charAt(char) //seethis 
  }

  setpass(pass)

  },[numallow,charallow,setpass])

  return (
    <div className='bg-gray-800 h-screen w-full  flex justify-center items-center  '>
      <div className='flex justify-center items-center flex-col h-fit w-120 border rounded-2xl gap-10'>
      <h1 className='text-center text-black text-4xl font-bold'>PASS GENERATOR</h1>
   <div>  <input 
      className='text-center outline-1 w-90 h-10 rounded-2xl bg-white text-black border-b-0 border-red-400'
       type="text" 
       value={pass}
       placeholder='password'/>
       <button className='border h-max text-2xl rounded bg-blue-400'>COPY</button>
       </div> 
    </div>
    </div>
  )
}

export default App