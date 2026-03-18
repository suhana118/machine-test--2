import { useState } from "react";
import axios from "axios";

function App() {

  const [id, setId] = useState("");


// complete task
  const completeTask = () => {

    axios.patch(
      "http://localhost:5000/complete",
      { id }
    )
    .then(res => {
      console.log(res.data);
      alert("Task completed");
    });

  };


  return (

    <div>

      <h1>Student Panel</h1>

      <input
        placeholder="Student ID"
        onChange={(e) => setId(e.target.value)}
      />

      <button onClick={completeTask}>
        Complete Task
      </button>

    </div>

  );
}

export default App;