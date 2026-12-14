import { useEffect, useState, useContext } from 'react';
import Title from './Title';
import './weeklyMenu.css';
import { ModeContext } from '../contexts/ModeContext';

export default function WeeklyMenu({setScreen, houseId}){
    const [menu, setMenu] = useState(createEmptyMenu());
    const [menuChanged, setMenuChanged] = useState(false);
    
    function createEmptyMenu(){
        const newMenu = {
            menu: {
                monday:{
                    lunch: {carbs: '', protein: '', veggie: ''},
                    dinner: {carbs: '', protein: '', veggie: ''}
                },
                tuesday:{
                    lunch: {carbs: '', protein: '', veggie: ''},
                    dinner: {carbs: '', protein: '', veggie: ''}
                },
                wednesday:{
                    lunch: {carbs: '', protein: '', veggie: ''},
                    dinner: {carbs: '', protein: '', veggie: ''}
                },
                thursday:{
                    lunch: {carbs: '', protein: '', veggie: ''},
                    dinner: {carbs: '', protein: '', veggie: ''}
                },
                friday:{
                    lunch: {carbs: '', protein: '', veggie: ''},
                    dinner: {carbs: '', protein: '', veggie: ''}
                },
                saturday:{
                    lunch: {carbs: '', protein: '', veggie: ''},
                    dinner: {carbs: '', protein: '', veggie: ''}
                },
                sunday:{
                    lunch: {carbs: '', protein: '', veggie: ''},
                    dinner: {carbs: '', protein: '', veggie: ''}
                }
            },
            houseId: houseId
        };
        return newMenu;
    }

    async function updateMenu(){
        try{
            const response = await fetch('http://localhost:4000/api/v1/weeklyMenu',{
                method: 'PUT',
                headers: { 'Content-Type': 'application/json'},//, Authorization: `Bearer ${token}` },
                body: JSON.stringify({menu: menu.menu, houseId})
            });
            if(!response.ok){
                const error = await response.json().catch(() => ({error: 'Unknown'}));
                return alert('Failed to update menu: ' + (error.error || response.statusText));
            }
            const data = await response.json();
            setMenu(data);
            setMenuChanged(false);
        } catch(err){}
    }

    async function postNewMenu(){
        try{
            const response = await fetch('http://localhost:4000/api/v1/weeklyMenu',{
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},//, Authorization: `Bearer ${token}` },
                body: JSON.stringify({menu: menu.menu, houseId})
            })
            if(!response.ok){
                const error = await response.json().catch(() => ({error: 'Unknown'}));
                return alert('Failed to add menu: ' + (error.error || response.statusText));
            }
            const data = await response.json();
            setMenu(data);
        } catch(err){}
    }

    useEffect(() => {
        async function fetchWeeklyMenu(){
            try{
                const response = await fetch(`http://localhost:4000/api/v1/weeklyMenu/${houseId}`);
                if(!response.ok){
                    throw new Error('HTTP Error:', response.status);
                }
                const menu = await response.json();
                
                if(!menu){
                    postNewMenu();
                }
                else setMenu(menu);
            } catch(err){
                console.log('ERROR:', err.message);
            } finally {

            }
        }
        fetchWeeklyMenu();
    }, [houseId]);

    function onChangeMenuInput(day, meal, field, value){
        const newMenu = {...menu};
        newMenu.menu[day][meal][field] = value;
        setMenu(newMenu);
        if(!menuChanged) setMenuChanged(true);
    }

    return (
    <div className="weekly-menu">
        <Title text='Weekly Menu' >
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className="image" onClick={() => setScreen('house')}>
                <title>Back</title>
                <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
                    <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                </g>
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className="image" onClick={async () => await updateMenu()}>
                <title>Save menu</title>
                <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 6L9 17l-5-5" color="green"/>
            </svg>
            <div className="menu-changed-txt" style={{visibility: menuChanged ? 'visible' : 'hidden'}}>Changes not saved</div>
        </Title>
        <table className="weekly-menu__table">
            <thead>
                <tr>
                    <th scope="col">Day</th>
                    <th scope="col">Turn</th>
                    <th scope="col">Carbs</th>
                    <th scope="col">Protein</th>
                    <th scope="col">Veggies</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Monday</th>
                    <th scope="row">Lunch</th>
                    <RowMenu menu={menu} meal="lunch" day="monday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Dinner</th>
                    <RowMenu menu={menu} meal="dinner" day="monday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Tuesday</th>
                    <th scope="row">Lunch</th>
                    <RowMenu menu={menu} meal="lunch" day="tuesday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Dinner</th>
                    <RowMenu menu={menu} meal="dinner" day="tuesday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Wednesday</th>
                    <th scope="row">Lunch</th>
                    <RowMenu menu={menu} meal="lunch" day="wednesday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Dinner</th>
                    <RowMenu menu={menu} meal="dinner" day="wednesday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Thursday</th>
                    <th scope="row">Lunch</th>
                    <RowMenu menu={menu} meal="lunch" day="thursday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Dinner</th>
                    <RowMenu menu={menu} meal="dinner" day="thursday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Friday</th>
                    <th scope="row">Lunch</th>
                    <RowMenu menu={menu} meal="lunch" day="friday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Dinner</th>
                    <RowMenu menu={menu} meal="dinner" day="friday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Saturday</th>
                    <th scope="row">Lunch</th>
                    <RowMenu menu={menu} meal="lunch" day="saturday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Dinner</th>
                    <RowMenu menu={menu} meal="dinner" day="saturday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Sunday</th>
                    <th scope="row">Lunch</th>
                    <RowMenu menu={menu} meal="lunch" day="sunday" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Dinner</th>
                    <RowMenu menu={menu} meal="dinner" day="sunday" onChange={onChangeMenuInput} />
                </tr>
            </tbody>
        </table>
    </div>);
}

function RowMenu({menu, meal, day, onChange}){
    const context = useContext(ModeContext);
    
    return (
        <>
         <td><input className={`form-input ${context}`} type="text" aria-label={`Carbs for ${meal} of ${day}`} value={menu?.menu?.[day]?.[meal]?.hidrato || ''} onChange={(e) => onChange(day, meal, "hidrato", e.target.value)}/></td>
         <td><input className={`form-input ${context}`} type="text" aria-label={`Protein for the ${meal} of ${day}`} value={menu?.menu?.[day]?.[meal]?.proteina || ''} onChange={(e) => onChange(day, meal, "proteina", e.target.value)}/></td>
         <td><input className={`form-input ${context}`} type="text" aria-label={`Vegetable for the ${meal} of ${day}`} value={menu?.menu?.[day]?.[meal]?.verdura || ''} onChange={(e) => onChange(day, meal, "verdura", e.target.value)}/></td>
        </>
    );
}