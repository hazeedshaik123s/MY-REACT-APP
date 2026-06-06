import { useState } from "react";

function Counter(){

  const [marks, setMarks] = useState(0);

  return(
    <div>

      <h2>Marks: {marks}</h2>

      <button onClick={() => setMarks(marks + 5)}>
        Add Marks
      </button>

    </div>
  )
}

export default Counter;