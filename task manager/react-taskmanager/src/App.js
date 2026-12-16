
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TaskDashboard from './components/taskdashboard';
import AddTask from './components/addtask';
import { useState, useEffect } from "react";
import { checkStatus,addTaskToDB ,fetchAllTasks} from './service/apiService';

function App() {
  const [tasks, setTasks] = useState([]);

   useEffect(()=>{
        doCheckServerStatus();
        doLoadTasks();
     },[])

     const doCheckServerStatus = async()=>{
      const result = await checkStatus();
      console.log(result.data);
      
     }
     const doLoadTasks = async()=>{
      const result = await fetchAllTasks();
      console.log(result.data);
     setTasks(result.data);
     }


    const addTask = async (newTask) => {
      console.log(newTask);
        const result = await addTaskToDB(newTask);
        console.log(result.data);
       // setTasks([...tasks, result.data]);
    };

    const deleteTask = (id) => {
  const updated = tasks.filter(task => task.id !== id);
  setTasks(updated);
};

  return (
    <div className="App">
     <BrowserRouter>
        <Routes>
          <Route path="/" element={<TaskDashboard tasks={tasks} deleteTask={deleteTask} />} ></Route>
        <Route path="/addtask" element={<AddTask addTask={addTask}  />}></Route>
       
        </Routes>
     </BrowserRouter>
         </div>
  );
}

export default App;
