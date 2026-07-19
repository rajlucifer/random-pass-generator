import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';
import { useRef } from 'react';

function App() {
  const [length,setLength] = useState(8);
  const [charAllowed,setCharAllowed] = useState(false);
  const [numberAllowed,setNumberAllowed] = useState(false);
  const [password,setPassword] = useState("");
  const passwordRef = useRef(null);
  const [copy,setCopy] = useState("copy");
  const [bg,setBg] =useState("bg-white");
  const passwordGenerator = ()=>{

    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let number = "0123456789";
    let specialChar = "!@#$%^&*()_+-=[]{}|;:'\",.<>/?`~\\";
    if(numberAllowed){
      str+=number;
    }
    if(charAllowed){
      str+=specialChar;
    }
    for(let i=1; i<=length; i++){
      let char = Math.floor(Math.random()*str.length +1);
      pass+= str.charAt(char);
    }
    setPassword(pass);

  }
  const copyPassword = ()=>{
    
    window.navigator.clipboard.writeText(passwordRef.current.value);
    setBg("bg-blue-500");
    setCopy("copied",);
     

    

  }
  useEffect(()=>{
    passwordGenerator();
    setCopy("copy");
    setBg("bg-white");

  },[length,numberAllowed,charAllowed,setPassword])
  

  return (
    <>
      <div className='w-full h-screen flex justify-center items-center'>
        <div className='w-[420px] h-[220px] border-2 border-black rounded-md  bg-gray-300 '>
          <div className='uppercase  font-bold text-[20px] text-center' >password generator</div>
          <div className='px-[50px] py-[20px] space-x-5 flex '>
            <input className='w-[200px ] h-[40px] outline rounded-md px-[10px]' ref={passwordRef} type='text' value={password} placeholder='Password' readOnly></input>
            <button className={`w-[60px] h-[40px] border-2 rounded-md ${bg} border-black '`} onClick={copyPassword} >{copy}</button>
          </div>
          <div className='px-[15px] py-[10px]   flex justify-between' >
            <input type="range" min={6} max={20} value={length} onChange={(e)=> setLength(e.target.value)} ></input>
            <label >value:{length}</label>
            <input type='checkbox' defaultChecked={numberAllowed} onChange={()=>{setNumberAllowed((prev)=> !prev)}}></input>
            <label>number</label>
            <input type='checkbox' defaultChecked={numberAllowed} onChange={()=>{setCharAllowed((prev)=> !prev)}} ></input>
            <label>specialChar</label>
             
             
          </div>
        </div>

      </div>
     
    </>
  )
}

export default App
