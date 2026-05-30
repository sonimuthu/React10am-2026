import React, { useEffect, useState } from "react";

export default function ApiCallOne() {
    const [data, setData] = useState([]);
    const [page,setpage]  =useState([]);
    const handlefetch = async () => {
        let res = await fetch("https://fakestoreapi.com/products");
        let fullers = await res.json();


        setData(fullers);
    }

useEffect(()=>{
    // handlefetch
    console.log("HEY LUFFY");

    return()=>{
        console.log("HEY ARUN");
    }
},[page])

   const handleadd = () =>{
    setpage(page+1)
   }

    return (
        <div>

<button onClick={handleadd}>Add</button>

            <div className="Prowrap">

                <div>
                    {data.map((da, i) => (
                        <div>
                            <div className="cardpro">
                                <img src={da.image} height={200} width={200} />
                                <h1>{da.title}</h1>
                                <h3>price : {da.price}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
