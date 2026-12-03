import { useState, useEffect } from "react";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import Sidebar from "./components/Sidebar";
import "./App.css";
import axios from "axios";

function App(){

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const [showRegister, setShowRegister] = useState(false);

    const[tasks, setTasks] = useState([]); 

    const[newTask, setNewTask] = useState(""); 

    useEffect(() => {
        const fetchTodos = async () => {
            try{
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    "http://localhost:3000/api/todos",
                    {
                        headers: {
                            Authorization: `Bearer ${token}` 
                        }
                    }
                );
                console.log(response.data);

                setTasks(response.data);
            } catch (error) {
                console.error(error);

            }
        };
        if (isLoggedIn) {
            fetchTodos();
        }

    }, [isLoggedIn]);
    
    if (!isLoggedIn) {
        if (showRegister) {
            return (
                <div>

                    <RegisterForm />

                    <p>
                        すでにアカウントをお持ちの方
                    </p>

                    <button onClick={() => setShowRegister(false)}>
                        ログインはこちら
                    </button>
                </div>
            );
        }
        return (
            <div>

                <LoginForm onLogin = {() => setIsLoggedIn(true)} 
                    />

                <p>
                    アカウントをお持ちでない方
                </p>

                <button onClick = {() => setShowRegister(true)}>
                    新規登録はこちら
                </button>
            </div>
        );
    }

/*タスク追加関数 */
const addTasks = async () => {
    if (newTask.trim() ==="") return;  
    
    try {
        const token = localStorage.getItem("token");

        await axios.post(
            "http://localhost:3000/api/todos",
            {
                title: newTask
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const response = await axios.get(
            "http://localhost:3000/api/todos",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setTasks(response.data);

        setNewTask("");

    } catch (error) {
        console.error(error);
    }
    
} ;

/*タスク完了を切り替える関数 */
const toggleTaskCompleted = async (id) =>{
    try {
        const token = localStorage.getItem("token");

        const currentTask = tasks.find(
            (task) => task.id === id
        );

        await axios.put(
            `http://localhost:3000/api/todos/${id}`,
            {
                title: currentTask.title,
                completed: !currentTask.completed
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const response = await axios.get(
            "http://localhost:3000/api/todos",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setTasks(response.data);
    } catch (error) {
        console.error(error);
    }
    
};

/*タスクを削除する関数 */
const deleteTask = async (id) => {
    try {
        const token = localStorage.getItem("token");

        await axios.delete(
            `http://localhost:3000/api/todos/${id}`,

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const response = await axios.get(
            "http://localhost:3000/api/todos",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setTasks(response.data);
        
    } catch (error) {
        console.error(error);
    }
};

return(
    <div className="layout">
        <Sidebar />

        <main className="main-content">

            <div className="app-container">
                
                <h1 className="app-title">
                    To Do リスト
                    </h1>
                    
                    <div className="task-input-container">
                        <input
                        type = "text"
                        value = {newTask}
                        onChange = {(e) => setNewTask(e.target.value)}
                        placeholder = "タスクを入力"
                        className = "task-input"
                        />
                        
                        <button onClick = {addTasks} className ="add-btn">
                            追加
                            </button>
                            
                            </div>
                            
                            <ul className="task-list">
                                
                                {tasks.map((task) => (
                                    
                                    <li key={task.id} className="task-item">
                                        <input
                                        type="checkbox"
                                        checked={task.completed

                                        }onChange={() => toggleTaskCompleted(task.id)}
                                        className="task-checkbox"
                                        />
                                        
                                        <span
                                        
                                        className={`task-text ${task.completed ? "completed" : ""}`}
                                        >
                                            {task.title}
                                            </span>
                                            
                                            <button className="delete-button" onClick={() => deleteTask(task.id)}>

                                                削除
                                                
                                                </button>
                                                
                                                </li>
        ))}
    </ul>
</div>
        </main>
    </div>


);
}
export default App;