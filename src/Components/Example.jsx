import react, { useEffect, useState } from "react";

 export default function Example(){
  
    const[name,setname] = useState(" ")

const handleName = (e)=>{
    console.log(e.target.value);

   
}



return(
    <div>
        <h1>Students from</h1>
        <lable >Name </lable>
        <input  onChange={handleName}placeholder="enter"/><br></br>
        <br></br>
        <lable>Age </lable>
        <input  placeholder="enter"/>
        <br></br>
<br></br>
        

    </div>
);

}

