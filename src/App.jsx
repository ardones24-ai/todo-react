import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("")

  const addTask = () => {
    if (inputValue.trim() === "") return;

    setTasks([...tasks, {text: inputValue, completed: false}]);

    setInputValue("");
  }

  const toggleComplete = (indexToggle) => {
    setTasks(tasks.map((task, index) =>
      index === indexToggle
        ? {...task, completed: !task.completed }
        : task
      ));
  }

  const deleteTask = (indexDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexDelete));
  }

  return (
    <div>
      <h1>My Todo App</h1>
      <p>Total tasks: {tasks.length}</p>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="container" 
        type="text" 
        placeholder="Enter your task..."
      />

      <button className="addBtn" onClick={addTask}>
          Add
        </button>


        {/*sorry brother i was curious, so i add */}
        <ul>
          {tasks.map((task, index) => (
            <li 
              key={index}
              onClick={() => toggleComplete(index)}
              style={{ textDecoration: task.completed ? "line-through" : "none"}}
            >
              {task.text}{""}
              <span>
                <button onClick={(e) => {
                  e.stopPropagation();
                  deleteTask(index)}}>
                  Delete
                </button>
              </span>
            </li>
          ))}
        </ul>


    </div>
  );
}

export default App;