import React from 'react';
import Data from './Data.json';
function Rundata() {

      const aa = Data.find((f) =>{
            return f.id === 1;
           
        })
  return (
    <div>{
      

         console.log(aa)
        }</div>
  )
}

export default Rundata