import {  Button, Stack, TextField } from '@mui/material'
import './App.css'
import { use, useState } from 'react'


function App() {
  const [amount,setAmount]=useState("")
  const [rate,setRate]=useState("")
  const [year,setYear]=useState("")
  const [Interest,setInterest]=useState(0)

  const [isInvalidAmount,setInvalidAmount]=useState(false)
  const [isInvalidRate,setInvalidRate]=useState(false)
  const [isInvalidYear,setInvalidYear]=useState(false)
  console.log(amount,rate,year);
  console.log(isInvalidAmount,isInvalidRate,isInvalidYear);
  
  
  const validRegExp=/^[0-9]*\.?[0-9]+$/


  const validateInput=(e)=>{
    
    const value=e.target.value
    const name=e.target.name

   if(name=='Pamount'){
    setAmount(value)
  }
  else if(name=='interestR'){
    setRate(value)
  }
  else{
    setYear(value)
  }
  if(validRegExp.test(value) || value==""){
  if(name=='Pamount'){
    setInvalidAmount(false)
  }
  else if(name=="interestR"){
    setInvalidRate(false)
  }
  else{
    setInvalidYear(false)
  }
}
else{
  if(name=='Pamount'){
    setInvalidAmount(true)
  }
  else if(name=="interestR"){
    setInvalidRate(true)
  }
  else{
    setInvalidYear(true)
  }
 } 
}

const handlecalculator=()=>{
  if(amount && rate&&year){
      setInterest((parseFloat(amount)*parseFloat(rate)*parseFloat(year))/100)

  }
  else{
    alert("please fill the form completely")
  }
}
const handlereset=()=>{
  setAmount("")
  setInterest(0)
  setYear("")
  setRate("")
  setInvalidAmount(false)
  setInvalidRate(false)
  setInvalidYear(false)
}

  return (
    <>
       <div className='bg-dark align-items-center justify-content-center d-flex  flex-column' style={{minHeight:'100vh'}}>
      <div className='bg-light rounded p-5' style={{height:'auto',width:'700px'}}>
         <h1 style={{fontFamily:"Roboto"}}>Simple Intrest Calculator</h1> 
         <p>Calculate Your Simple Intrest Easily</p>

         <div className='bg-warning rounded align-items-center justify-content-center d-flex flex-column' style={{width:'600px',height:'200px'}}>
           <p className='text-light'style={{fontSize:'40px'}}>₹{Interest}</p>
           <h2 className='text-light'  style={{fontFamily:"Roboto"}}>Total Simple Interest</h2>
         </div>
         <form className='my-4 align-items-center justify-content-center d-flex  flex-column ' >
          <TextField value={amount} name='Pamount' onChange={(e)=> validateInput(e)} className='w-100 mb-2' id="outlined-basic" label="Amount" variant="outlined" />
          {
            isInvalidAmount &&
                      <p className='text-danger fw-bold'>Invalid Amount</p>
          }
          <TextField value={rate} name='interestR' onChange={(e)=> validateInput(e)} className='w-100 mb-2' id="outlined-basic" label="Interest Rate" variant="outlined" />
          {
            isInvalidRate &&
                      <p className='text-danger fw-bold'>Invalid Interest Rate </p>
          }

          <TextField value={year} name='period' onChange={(e)=> validateInput(e)} className='w-100 mb-2' id="outlined-basic" label="Year" variant="outlined" />
          {
            isInvalidYear &&
                      <p className='text-danger fw-bold'>Invalid Year</p>
          }
          <Stack className='mt-5' direction="row" spacing={2}>
           <Button onClick={handlecalculator} variant="text" className='px-5 py-2 bg-dark text-light'>CALCULATE</Button>
            <Button onClick={handlereset} variant="text" className='px-5 py-2' style={{border:'1px solid '}}>RESET</Button>
              </Stack>


          
         </form>
      </div>
    </div>

   
    </>
  )
}

export default App

