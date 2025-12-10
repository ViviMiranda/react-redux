import React from "react";
import { useSelector } from "react-redux";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const App = () => {
  //Accedemos al estado mediante useSelector
  const taskState = useSelector((state) => state.tasks);
  console.log(taskState);

  return (
    <div>
      <h1 className="text-4xl font-bold text-center text-gray-800 py-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg">
        React Redux Toolkit
      </h1>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/create-task" element={<TaskForm />} />
          <Route path="/edit-task/:id" element={<TaskForm />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
