import React, { useState } from "react";
import Products from "./Products";
import Costs from "./Costs";

function App() {
  var [a, b] = useState(61);
  return (
    <div>
      <div className="bg-red-500 text-white text-4xl p-10">
        My To-Do List
      </div>
      <h1>{a}</h1>
      <br />
      <Products />
      <br />
      <button onClick={()=>b(a+1)} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
        Click
      </button>
      <br />
      <br />
      <Costs price ={a} />
    </div>
  );
}

export default App;
