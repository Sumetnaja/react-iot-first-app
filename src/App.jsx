//rfc------------------
import React from 'react'
import ShowHey from './ShowHey.jsx'

 export default function App() {
  const iotwow = {textAlign:"center", color:"green"}
   return(
     <>
        {/* <h1>* style="color:red; text-align:center">*/}
        <ShowHey />
        <h1 style={{color:"blue", textAlign:"center"}}>
          Sumet Yangngam
        </h1>
        <ShowHey />
        <hr />
        <p style={iotwow}>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsum, consequuntur.
        </p>
        <h3>
          Wow wow wow
        </h3>
        <p style={iotwow}>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Natus, nesciunt.
        </p>
        <hr />
        <span>
          create by MayMay
        </span>
     </>
   )
 }

//rfce-------------
// import React from "react";

// function App() {
//   return (
//     <div>App</div>
//   )
// }

// export default App

//rafc------------------
// import React from "react";

// export const App = () => {
//   return (
//     <div>App</div>
//   )
// }

//rafce-----------
// import React from 'react'

// const App = () => {
//   return (
//     <div>App</div>
//   )
// }

// export default App
