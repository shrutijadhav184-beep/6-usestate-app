import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
//on varible valiue cahnge,c
//usestate-on varible state changes,re-render the component
//1.varible to store defalt state/value
//2.function to update/change default state/value
// function Counter()
// {
//   let[count,setCount]=useState(0)
//  // let count = 0
//   function changeCounter()
//   {
//     //count = count+1
//     setCount(count+1)
//     console.log(count);
//   }
//   return(
//     <>
//     <h1>Counter:{count}</h1>
//     <button onClick={()=>{changeCounter()}}>+1</button>
//     </>
//   )
// }

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <Counter/>
// )
function ChangeTextcolor()
{
  let[count,setColor]=useState("black");
  return(
    <>
    <h1>hello change the color</h1>
     <button onClick={() => setColor("red")}>
        Change Color
      </button>
    </>
  )
}