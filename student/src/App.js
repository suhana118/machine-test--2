import axios from "axios";

function App() {

  const complete = () => {

    axios.patch(
      "http://localhost:5000/complete",
      { id: "PUT_ID_HERE" }
    );

  };

  return (
    <div>

      <h1>Student</h1>

      <button onClick={complete}>
        Complete Task
      </button>

    </div>
  );
}

export default App;