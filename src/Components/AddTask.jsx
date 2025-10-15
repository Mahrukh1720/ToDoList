export default function AddTask({taskList, setTaskList, task, setTask}){
    function handleSubmit(e){     // This function runs when the form is submitted
        e.preventDefault(); // stop page from refreshing
        if(task.id){
          const date = new Date(); // get current date and time
          const updateTaskList = taskList.map((todo)=> todo.id=== task.id ?
          {
            id: task.id,
            name:task.name,
            time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`,
          } 
            :todo
         );
         setTaskList(updateTaskList);
         setTask({});
        }
        else{  
           const date = new Date();
          const newTask = {   // create new task object
            id: date.getTime(),   // unique id using time      
            name:e.target.task.value, // get value from input
            time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`, // show date and time
        };
      setTaskList([...taskList, newTask]);
    setTask({});
      }

    }
  return (<>

  <section className="addTask">
    <form onSubmit={handleSubmit}>  {/* form for adding new task */}
        <input type="text"
         name="task" 
         autoComplete="off"  // turn off auto-suggestion
         placeholder="Add Task"
          maxLength={25} //maximum 25 characters allowed
          value={task.name || ""}
          onChange={(e)=> setTask({...task, name: e.target.value})}/>
          
          {/*auto suggest ko off karna k liya hum autocomplete ka use kar rahi hai, max lenght main hum character spectaled karti hai */}
        <button type="submit">{task.id? "Update":"Add"}</button>
    </form>

  </section>
  </>)}