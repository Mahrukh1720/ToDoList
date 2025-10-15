export default function ShowTask({taskList, setTaskList, task, setTask}){

    {/*const tasks =[
        {id:10001, name:"Task 1", time:"18:26:03 08/10/2025"},
        {id:10002, name:"Task 2", time:"18:26:03 08/10/2025"},
        {id:10003, name:"Task 3", time:"18:26:03 08/10/2025"},
         {id:10004, name:"Task 4", time:"18:26:03 08/10/2025"},
    ]; */}

    function handleEdit(id){
      const selectedTask = taskList.find((todo)=> todo.id === id);
      setTask(selectedTask);
    }

    function handleDelete(id){
      const updateTaskList = taskList.filter((todo)=> todo.id !== id);
      setTaskList(updateTaskList);
    }
  return (<>

  <section className="showTask">
    <div className="head">
    <div>
    <span className="title">Todo</span>
    <span className="count">{taskList.length}</span>
    </div>
    
    <button className="ClearAll" onClick={()=> setTaskList([])}>ClearAll</button>
    </div>
   
    <ul>

 {taskList.map((todo)=>(
       <li key={todo.id}>
    <p>
        <span className="name">{todo.name}</span>
        <span className="time">{todo.time}</span>
    </p>
    <i className="bi bi-pencil-square" onClick={()=> handleEdit(todo.id)}></i>
    <i className="bi bi-trash" onClick={()=> handleDelete(todo.id)}></i>
        </li>

 )

)}
</ul>
  </section>
  </>);
  }
