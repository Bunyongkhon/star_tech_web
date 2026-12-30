import { useState } from "react";

export default function ProductForm (){
    const [prodcutName, setProductName] = useState("");

    return(
        <>
        <input
            type="text"
            value={prodcutName}
            onChange={(event)=>setProductName(event.target.value)}
            className=" p-2 border mt-9"
        />

        <p>
            Product Name is :{prodcutName}
        </p>
        
        </>
    )
}