import axios from "axios";
import { useState, useEffect } from "react";

function App() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/students")
      .then(res => setStudents(res.data));
  }, []);

  return (
    <div>

      <h1>Admin</h1>

      {students.map(s => (
        <p>{s.name} - level {s.level}</p>
      ))}

    </div>
  );
}

export default App;