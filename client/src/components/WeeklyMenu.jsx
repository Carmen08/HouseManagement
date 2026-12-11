import { useEffect, useState } from 'react';
import Title from './Title';
import './weeklyMenu.css';

export default function WeeklyMenu({setScreen, houseId}){
    const [menu, setMenu] = useState(createEmptyMenu());

    function createEmptyMenu(){
        const newMenu = {
            menu: {
                lunes:{
                    comida: {hidrato: '', proteina: '', verdura: ''},
                    cena: {hidrato: '', proteina: '', verdura: ''}
                },
                martes:{
                    comida: {hidrato: '', proteina: '', verdura: ''},
                    cena: {hidrato: '', proteina: '', verdura: ''}
                },
                miercoles:{
                    comida: {hidrato: '', proteina: '', verdura: ''},
                    cena: {hidrato: '', proteina: '', verdura: ''}
                },
                jueves:{
                    comida: {hidrato: '', proteina: '', verdura: ''},
                    cena: {hidrato: '', proteina: '', verdura: ''}
                },
                viernes:{
                    comida: {hidrato: '', proteina: '', verdura: ''},
                    cena: {hidrato: '', proteina: '', verdura: ''}
                },
                sabado:{
                    comida: {hidrato: '', proteina: '', verdura: ''},
                    cena: {hidrato: '', proteina: '', verdura: ''}
                },
                domingo:{
                    comida: {hidrato: '', proteina: '', verdura: ''},
                    cena: {hidrato: '', proteina: '', verdura: ''}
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
            //const updatedMenu = data.menu;
            setMenu(data);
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
            // const createdMenu = data.menu;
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
        </Title>
        <table className="weekly-menu__table">
            <thead>
                <tr>
                    <th scope="col">Día</th>
                    <th scope="col">Turno</th>
                    <th scope="col">Hidrato</th>
                    <th scope="col">Proteína</th>
                    <th scope="col">Verdura</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Lunes</th>
                    <th scope="row">Comida</th>
                    <RowMenu menu={menu} meal="comida" day="lunes" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <RowMenu menu={menu}     meal="cena" day="lunes" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Martes</th>
                    <th scope="row">Comida</th>
                    <RowMenu menu={menu} meal="comida" day="martes" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <RowMenu menu={menu} meal="cena" day="martes" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Miércoles</th>
                    <th scope="row">Comida</th>
                    <RowMenu menu={menu} meal="comida" day="miercoles" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <RowMenu menu={menu} meal="cena" day="miercoles" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Jueves</th>
                    <th scope="row">Comida</th>
                    <RowMenu menu={menu} meal="comida" day="jueves" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <RowMenu menu={menu} meal="cena" day="jueves" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Viernes</th>
                    <th scope="row">Comida</th>
                    <RowMenu menu={menu} meal="comida" day="viernes" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <RowMenu menu={menu} meal="cena" day="viernes" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Sábado</th>
                    <th scope="row">Comida</th>
                    <RowMenu menu={menu} meal="comida" day="sabado" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <RowMenu menu={menu} meal="cena" day="sabado" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Domingo</th>
                    <th scope="row">Comida</th>
                    <RowMenu menu={menu} meal="comida" day="domingo" onChange={onChangeMenuInput} />
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <RowMenu menu={menu} meal="cena" day="domingo" onChange={onChangeMenuInput} />
                </tr>
            </tbody>
        </table>
    </div>);
}

function RowMenu({menu, meal, day, onChange}){
    return (
        <>
         <td><input type="text" aria-label={`Hidrato para la ${meal} del ${day}`} value={menu?.menu?.[day]?.[meal]?.hidrato || ''} onChange={(e) => onChange(day, meal, "hidrato", e.target.value)}/></td>
         <td><input type="text" aria-label={`Proteína para la ${meal} del ${day}`} value={menu?.menu?.[day]?.[meal]?.proteina || ''} onChange={(e) => onChange(day, meal, "proteina", e.target.value)}/></td>
         <td><input type="text" aria-label={`Verdura para la ${meal} del ${day}`} value={menu?.menu?.[day]?.[meal]?.verdura || ''} onChange={(e) => onChange(day, meal, "verdura", e.target.value)}/></td>
        </>
    );
}