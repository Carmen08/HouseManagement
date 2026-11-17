import {useState} from 'react';
import MenuButton from './MenuButton';
import './toDoPage.css';
import Title from './Title';

export default function ToDoPage({setScreen}){
    /*
        * Títol ToDo list
        * fletxa enrere al costat de la caseta per tornar a casa 
        * Llistat de checks, amb tasques per fer, i a la dreta de cada tasca un botó per eliminar-la
        * Botó per afegir tasca nova, que obre un input per escriure la tasca i un botó per guardar-la
        * Quan es chequi una casella, tatxar-la i posar-la al final de la llista, i deschekjar-la si es deschequeja
    */

    function onAddTask(){

    }

    function onDeleteTask(){}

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
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className="delete" onClick={onDeleteTask}>
                    <title>Delete</title>
                    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 11v6m4-6v6m5-11v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
            </Title>
            <ul className="todo-list">
                <ToDoItem text="Buy groceries" />
                <ToDoItem text="Clean the house" />
                <ToDoItem text="Do laundry" />
            </ul>
        </div>
    );
}

function ToDoItem({text}){
    const [checked, setChecked] = useState(false);
    const labelStyle = checked ? {textDecoration: 'line-through', color: 'gray'} : {textDecoration: 'none', color: 'black'};

    function handlecheck(e){
        setChecked(!checked);
    }
    
    return (
        <li >
            <label style={labelStyle}>
                <input type="checkbox" checked={checked} onChange={handlecheck} />
                {text}
            </label>
        </li>
    );
}