import React, { useState } from "react";

function Costs(props) {
    const [a,b] = useState(false);
  return (
    <div>
      <h1> Cost = {props.price} </h1>
      <br />
      <p className= "text-black">State is {a===true ? 1 : 0}</p>
    </div>
  );
}

export default Costs;
