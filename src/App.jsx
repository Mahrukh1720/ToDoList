import { useEffect, useState } from "react";
import"./App.css";
import AddTask from "./Components/AddTask";
import Header from "./Components/Header";
import ShowTask from "./Components/ShowTask";
export default function App(){

  const[taskList, setTaskList] = useState([
    JSON.parse(localStorage.getItem("taskList")) || []
  ]);  // useState hook to store all tasks (task list)
  const[task, setTask]=useState({});
  useEffect(()=>{
    localStorage.setItem("taskList", JSON.stringify(taskList));
  }, [taskList]);
  return (<>

                              
  <div className="container">  {/* container is the main wrapper when we use Bootstrap */}
 
       
   {/* importing and displaying components */}
    <Header/> {/* top part with logo and themes */}
    <AddTask taskList={taskList} setTaskList={setTaskList} task={task} setTask={setTask}/> {/* form for adding tasks */}
    <ShowTask taskList={taskList} setTaskList={setTaskList} task={task} setTask={setTask}/> {/* show list of all added tasks */}

  </div>
  </>);
}