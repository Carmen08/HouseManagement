import {useState, useRef, useEffect} from 'react';
import './toDoPage.css';
import Title from './Title';

export default function ToDoPage({setScreen, houseId}){
    const [tasks, setTasks] = useState([]);
    const nextId = useRef(0);
    /*
        * Títol ToDo list
        * fletxa enrere al costat de la caseta per tornar a casa 
        * Llistat de checks, amb tasques per fer, i a la dreta de cada tasca un botó per eliminar-la
        * Botó per afegir tasca nova, que obre un input per escriure la tasca i un botó per guardar-la
        * Quan es chequi una casella, tatxar-la i posar-la al final de la llista, i deschekjar-la si es deschequeja
    */

    useEffect(() => {
        async function fetchTasks(){
            try{
                const response = await fetch(`http://localhost:4000/api/v1/tasks/${houseId}`);
                if(!response.ok){
                    throw new Error('HTTP Error:', response.status);
                }
                const tasks = await response.json();
                setTasks(tasks);
            } catch(err){
                console.log('ERROR:', err.message);
            } finally {

            }
        }
        fetchTasks();
    }, [houseId]);
    
    function onAddTask(){
        const newTask = {
            houseId: houseId,
            text: 'Nova tasca',
            completed: 0
        };
        async function postTask(){
            const response = await fetch('http://localhost:4000/api/v1/tasks',{
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},//, Authorization: `Bearer ${token}` },
                body: JSON.stringify(newTask)
            })
            if(!response.ok){
                const error = await response.json().catch(() => ({error: 'Unknown'}));
                return alert('Failed to add task: ' + (error.error || response.statusText));
            }
            const data = await response.json();
            const createdTask = data.task;
            setTasks([...tasks, createdTask]);
        }
        postTask();
    }

    function onDeleteCompletedTasks(){
        //DELETE task
        //if succesfull, then update the tasks state
        async function deleteCompletedTasks(){
            const response = await fetch(`http://localhost:4000/api/v1/tasks/completed/${houseId}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json'},//, Authorization: `Bearer ${token}` },
            })
            if(!response.ok){
                const error = await response.json().catch(() => ({error: 'Unknown'}));
                return alert('Failed to delete completed tasks: ' + (error.error || response.statusText));
            }
            const data = await response.json();
            setTasks(tasks.filter(t => !t.completed));
        }
        deleteCompletedTasks();
    }

    function onUpdateTask(id, task){
        const updatedTask = { 
            text: task.text,
            completed: task.completed ? 1 : 0
        }
        
        async function putTask(){
           const response = await fetch(`http://localhost:4000/api/v1/tasks/${id}`,{
                method: 'PUT',
                headers: { 'Content-Type': 'application/json'},//, Authorization: `Bearer ${token}` },
                body: JSON.stringify(updatedTask)
            })
            if(!response.ok){
                const error = await response.json().catch(() => ({error: 'Unknown'}));
                return alert('Failed to update task: ' + (error.error || response.statusText));
            }
            const data = await response.json();
            const updatedTaskData = data.task;
            setTasks(tasks.map(t => t._id === id ? {...t, ...updatedTaskData} : t));
        }
        putTask();
    }

    return (
        <div className="todo-page">
            <Title text="ToDo List">
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className="image" onClick={() => setScreen('house')}>
                    <title>Back</title>
                    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
                        <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    </g>
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className="image" onClick={onAddTask}>
                    <title>Add</title>
                    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7-7v14"/>
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className="delete" onClick={onDeleteCompletedTasks}>
                    <title>Delete</title>
                    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 11v6m4-6v6m5-11v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
            </Title>
            <ul className="todo-list">
                {tasks.map((task, index) => (
                    <ToDoItem key={task._id} initialText={task.text} completed={task.completed} id={task._id} onUpdate={onUpdateTask} />
                ))}
            </ul>
        </div>
    );
}

function ToDoItem({initialText, completed, id, onUpdate}){
    const [checked, setChecked] = useState(completed);
    const [isEditing, setIsEditing] = useState(false);
    const [text, setText] = useState(initialText);
    const labelStyle = checked ? {textDecoration: 'line-through', color: 'gray'} : {textDecoration: 'none', color: 'black'};

    function handleCheck(){
        if(!isEditing) {
            setChecked(current => !current);
            onUpdate(id, {completed: !checked, text: text});
        }
    }

    function handleLabelClick(e){
        e.preventDefault();
        if(!checked){
            setIsEditing(current => !current);
            //onUpdate(id, {text: text});
        }
    }

    function handleKeyDown(e){
        if(e.key === 'Enter'){
            setText(e.target.value);
            setIsEditing(false);
            onUpdate(id, {text: e.target.value, completed: checked});
        }
    }
    
    return (
        <li >
            <label style={labelStyle} onClick={handleLabelClick}>
                <input
                    type="checkbox"
                    checked={checked}
                    onClick={e => e.stopPropagation()}
                    onChange={handleCheck}
                />
                {isEditing
                    ? <input type="text" defaultValue={text} onClick={e => e.stopPropagation()} onKeyDown={e => handleKeyDown(e)} autoFocus />
                    : text}
            </label>
        </li>
    );
}