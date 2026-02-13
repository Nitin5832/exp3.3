import React from "react";
import Student from "./classes/Student";
import Teacher from "./classes/Teacher";
import "./App.css";

function App() {
  const student1 = new Student("Alice", 20, "A");
  const student2 = new Student("Bob", 22, "B");
  const teacher1 = new Teacher("Mr. Smith", 40, "Mathematics");

  const people = [student1, student2, teacher1];

  return (
    <div className="container">
      <h1>Person Class Hierarchy</h1>
      <div className="card-grid">
        {people.map((p, i) => (
          <div className="card" key={i}>
            <h2>{p.name}</h2>
            <p>{p.getDetails()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;