import {useState} from 'react';
import MenuButton from './MenuButton';
import './toDoPage.css';

export default function ToDoPage({setScreen}){
    /*
        * Títol ToDo list
        * fletxa enrere al costat de la caseta per tornar a casa 
        * Llistat de checks, amb tasques per fer, i a la dreta de cada tasca un botó per eliminar-la
        * Botó per afegir tasca nova, que obre un input per escriure la tasca i un botó per guardar-la
        * Quan es chequi una casella, tatxar-la i posar-la al final de la llista, i deschekjar-la si es deschequeja
    */

    return (
        <div className="todo-page">
            <MenuButton title='Back' svgClass='back' handleClick={() => setScreen('house')} >
                <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m12 19l-7-7l7-7m7 7H5"/>
            </MenuButton>
            <h1>ToDo List</h1>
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