import { useEffect, useState } from "react";
import {useAuth} from "../context/AuthContext";
import api from "../api/axios"

function Tasks() {
    const [tasks, setTask] = useState([]);
    const {token} = useAuth();

    useEffect(()=>{
        async function fetchTask(){
            const response = await api.get("/tasks", {headers:{Authorization : `Bearer ${token}`}});
            setTask(response.data)
        }
        fetchTask();
    },[]);

    return (
       <div>
        {tasks.map((task)=>{
            <p key={task.id}>{task.title}</p>
        })}
       </div>
    )
}

export default Tasks;
