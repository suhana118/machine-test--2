import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");


// get students
  const getStudents = () => {

    axios.get("http://localhost:5000/students")
      .then(res => setStudents(res.data));

  };


// add student
  const addStudent = () => {

    axios.post("http://localhost:5000/addStudent", {
      name,
      email
    })
    .then(() => {
      getStudents();
    });

  };


  useEffect(() => {
    getStudents();
  }, []);


  return (

    <div>

      <h1>Admin Panel</h1>

      <h3>Add Student</h3>

      <input
        placeholder="name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={addStudent}>
        Add
      </button>


      <h3>Students List</h3>

      {
        students.map((s, i) => (

          <p key={i}>
            {s.name} | level {s.level} | points {s.points}
          </p>

        ))
      }

    </div>

  );
}

export default App;