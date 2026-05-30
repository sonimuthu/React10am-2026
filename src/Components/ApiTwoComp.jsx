import React from "react";

export default function ApiTwoComp(){
    const [apidata,setdata] = useState([])


    const handlefetch = () =>{
        let res = await fetch("api url")
        let data = await res.json()
        setapidata(data)
    }
}

return(
    <div>
        <button onClick={handlefetch}>Call Api</button>
        {apidata.map((da,i)=>(
           <div>
            <h1>{da.name}</h1>
            </div>
        ))}
    </div>
)