import React, { useCallback, useMemo, useState } from "react";
import TicketBook from "./Components/TicketBook";
import "./App.css"
import ApiCallOne from "./Components/ApiCallOne";
import Example from "./Components/Example";
import Home from "./Components/Home";
import About from "./Components/About";
import Product from "./Components/Product";
import {BrowserRouter,Link, Routes,Route} from "react-router-dom";
import MovieBook from "./Components/MovieBook";

function App(){

  const[islog,setislog] = useState(true)

  const handlelog = () =>{
    setislog(false)
  }

  // const[names,setnames] = useState(["luffy","arun","zoro"])

  const[names,setnames] = useState("")
const handledata = (a)=>{
console.log(a);
setnames(a);
}

// const handlemutiply =useMemo((no1,no2)=>{
//           let a = no1 * no2
//           return a
// },[no1,no2])


// const handlemutiply =useCallback((no1,no2)=>{
//           let a = no1 * no2
//           return a
// },[no1,no2])

  return(
    <BrowserRouter>
    <div>
      {/* <h1>Today-{names}</h1> */}
     <h1>Today</h1>


    {/* {islog ? <ApiCallOne/> :null} */}
      
    {/* <TicketBook/> */}
    {/* <ApiCallOne/> */}
  
     {/* <button onClick={handlelog}>Logout</button> */}
      
    {/* <Link to="/"> Home</Link>

    <Link to="/About"> About</Link>

    <Link to="/Product"> Product</Link>
      
      <Routes>
     <Route path="/" element={<Home/>}/>

     <Route path="/" element={<About/>}/>

     <Route path="/" element={<Product/>}/>

     </Routes>
    */}

<MovieBook name= "Karuppu" rating="8"  setnames={setnames}/>
<MovieBook name=  "Mankatha" rating="5" setnames={setnames} />


    </div>
</BrowserRouter>
  )
}
  




          
export default React.memo(App);