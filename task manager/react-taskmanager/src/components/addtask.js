import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
    function AddTask({addTask}){
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [dueDate, setDueDate] = useState("");

    const navigate = useNavigate();

        const handleSubmit = (event) => {
        event.preventDefault();

        const newTask = {
            id: Math.random(),
            title: title,
            status: status,
            description: description,
            priority: priority,
            dueDate: dueDate

        };

        addTask(newTask);

        navigate("/");
    };

        return(
            <div>
                <h1> Task Manager App</h1>
                <h2> Add Task</h2>
                <form className="basic-form" onSubmit={handleSubmit}>
                    <label> Task Title</label>
                    <input type="text" value={title} onChange={(event) => setTitle(event.target.value)}/>
                    <br/>

                    <label> Task Description</label>
                    <input type="text" value={description} onChange={(event) => setDescription(event.target.value)}/>
                    <br/> 
                    
                   
                    
    <label> Task Status</label>

                    <select value={status} onChange={(event) => setStatus(event.target.value)}>
                        <option>pending</option>
                        <option>in-progress</option>
                        <option>completed</option>
                    </select><br></br>

                    <label> Task Priority</label>
                    <select value={priority} onChange={(event) => setPriority(event.target.value)}>

                        <option>low</option>
                        <option>medium</option>
                        <option>high</option>
                    </select><br></br>
                    

                     <label> Task Due Date</label>
                    <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)}/>
                    <br/> 
                <button type="submit">Add Task</button>
                </form>
        </div>
        )

    }
    export default AddTask;
