import React, { useState } from "react";
import './index.scss';
import rocket from '../public/Layer.png'
import list from '../public/list.png'


const App = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }

  function addTask() {
    if (newTask.trim() !== "") {
      setTasks(t => [...t, { text: newTask, done: false }]);
      setNewTask("");
    }
  }

  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  function toggleTask(index) {
    setTasks(tasks.map((task, i) =>
      i === index ? { ...task, done: !task.done } : task
    ));
  }

  const doneCount = tasks.filter(t => t.done).length;

  return (
    <div className="container">
      <nav className="navbar">
        <div className="rockets">
          <span className="rocket-icon">
            <img src={rocket} alt="rocket" />
          </span>
          <h1 className="todo__title">Reactda Todolist</h1>
        </div>
        <div className="inputs">
          <input
            type="text"
            className="todo__input"
            placeholder="Eslatma qoshing"
            value={newTask}
            onChange={handleInputChange}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button className="todo__btn" onClick={addTask}>Qoshish +</button>
        </div>
      </nav>

      <div className="main">
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-label blue">Yozilganlar</span>
            <span className="stat-count">{tasks.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label purple">Bajarilgan</span>
            <span className="stat-count">
              {tasks.length > 0 ? `${doneCount} / ${tasks.length}` : "0"}
            </span>
          </div>
        </div>

        {tasks.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">
              <img src={list} alt="list" />
            </div>
            <h2>Royxatlar Bo'm bo'sh</h2>
            <p>Eslatma qoshish uchun yozing</p>
          </div>
        )}

        <ol className="task__list">
          {tasks.map((task, index) => (
            <li key={index} className={`task__item ${task.done ? "done" : ""}`}>
              <button
                className={`task__check ${task.done ? "checked" : ""}`}
                onClick={() => toggleTask(index)}
              >
                {task.done && (
                  <svg viewBox="0 0 12 9" fill="none">
                    <path d="M1 4L4.5 7.5L11 1" stroke="white" strokeWidth="2"
                      strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
              <span className="task__text">{task.text}</span>
              <button className="task__delete" onClick={() => deleteTask(index)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                  <path d="M10 11v6"/><path d="M14 11v6"/>
                  <path d="M9 6V4h6v2"/>
                </svg>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default App;