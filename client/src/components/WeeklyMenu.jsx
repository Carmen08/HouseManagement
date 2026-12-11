import { useEffect, useState } from 'react';
import Title from './Title';
import './weeklyMenu.css';

export default function WeeklyMenu({setScreen, houseId}){
    const [menu, setMenu] = useState(createEmptyMenu());
    console.log('WeeklyMenu render, houseId:', houseId, 'menu:', menu);
    function createEmptyMenu(){
        const newMenu = {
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
        };
        return newMenu;
    }

    function handleMenuChange(day, meal, field, value){
        console.log(`Updating menu for ${day} ${meal} ${field} to ${value}`);
        console.log(`Current menu state:`, menu);
        console.log('Menu[day]:' , menu.menu[day]);
        // setMenu(prevMenu => ({
        //     ...prevMenu,
        //     [day]: {
        //         ...prevMenu[day],
        //         [meal]: {
        //             ...prevMenu[day][meal],
        //             [field]: value
        //         }
        //     }
        // }));
    }

    async function postNewMenu(){
        try{
            const response = await fetch('http://localhost:4000/api/v1/weeklyMenu',{
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},//, Authorization: `Bearer ${token}` },
                body: JSON.stringify({menu, houseId})
            })
            if(!response.ok){
                const error = await response.json().catch(() => ({error: 'Unknown'}));
                return alert('Failed to add menu: ' + (error.error || response.statusText));
            }
            const data = await response.json();
            const createdMenu = data.menu;
            setMenu(createdMenu);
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
                console.log('Fetched menu:', menu);
                if(!menu){
                    console.log('No menu found for houseId:', houseId, 'Creating new menu... //menu:', menu);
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
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" onClick={() => alert('Menu saved!')}>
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
                    <td><input type="text" aria-label="Hidrato para la comida del lunes" value={menu?.weekMenu?.lunes?.comida?.hidrato || ''} onChange={(e) => handleMenuChange('lunes', 'comida', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la comida del lunes" value={menu?.weekMenu?.lunes?.comida?.proteina || ''} onChange={(e) => handleMenuChange('lunes', 'comida', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la comida del lunes" value={menu?.weekMenu?.lunes?.comida?.verdura || ''} onChange={(e) => handleMenuChange('lunes', 'comida', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del lunes" value={menu?.weekMenu?.lunes?.cena?.hidrato || ''} onChange={(e) => handleMenuChange('lunes', 'cena', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la cena del lunes" value={menu?.weekMenu?.lunes?.cena?.proteina || ''} onChange={(e) => handleMenuChange('lunes', 'cena', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la cena del lunes" value={menu?.weekMenu?.lunes?.cena?.verdura || ''} onChange={(e) => handleMenuChange('lunes', 'cena', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Martes</th>
                    <th scope="row">Comida</th>
                    <td><input type="text" aria-label="Hidrato para la comida del martes" value={menu?.weekMenu?.martes?.comida?.hidrato || ''} onChange={(e) => handleMenuChange('martes', 'comida', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la comida del martes" value={menu?.weekMenu?.martes?.comida?.proteina || ''} onChange={(e) => handleMenuChange('martes', 'comida', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la comida del martes" value={menu?.weekMenu?.martes?.comida?.verdura || ''} onChange={(e) => handleMenuChange('martes', 'comida', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del martes" value={menu?.weekMenu?.martes?.cena?.hidrato || ''} onChange={(e) => handleMenuChange('martes', 'cena', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la cena del martes" value={menu?.weekMenu?.martes?.cena?.proteina || ''} onChange={(e) => handleMenuChange('martes', 'cena', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la cena del martes" value={menu?.weekMenu?.martes?.cena?.verdura || ''} onChange={(e) => handleMenuChange('martes', 'cena', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Miércoles</th>
                    <th scope="row">Comida</th>
                    <td><input type="text" aria-label="Hidrato para la comida del miércoles" value={menu?.weekMenu?.miercoles?.comida?.hidrato || ''} onChange={(e) => handleMenuChange('miercoles', 'comida', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la comida del miércoles" value={menu?.weekMenu?.miercoles?.comida?.proteina || ''} onChange={(e) => handleMenuChange('miercoles', 'comida', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la comida del miércoles" value={menu?.weekMenu?.miercoles?.comida?.verdura || ''} onChange={(e) => handleMenuChange('miercoles', 'comida', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del miércoles" value={menu?.weekMenu?.miercoles?.cena?.hidrato || ''} onChange={(e) => handleMenuChange('miercoles', 'cena', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la cena del miércoles" value={menu?.weekMenu?.miercoles?.cena?.proteina || ''} onChange={(e) => handleMenuChange('miercoles', 'cena', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la cena del miércoles" value={menu?.weekMenu?.miercoles?.cena?.verdura || ''} onChange={(e) => handleMenuChange('miercoles', 'cena', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Jueves</th>
                    <th scope="row">Comida</th>
                    <td><input type="text" aria-label="Hidrato para la comida del jueves" value={menu?.weekMenu?.jueves?.comida?.hidrato || ''} onChange={(e) => handleMenuChange('jueves', 'comida', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la comida del jueves" value={menu?.weekMenu?.jueves?.comida?.proteina || ''} onChange={(e) => handleMenuChange('jueves', 'comida', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la comida del jueves" value={menu?.weekMenu?.jueves?.comida?.verdura || ''} onChange={(e) => handleMenuChange('jueves', 'comida', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del jueves" value={menu?.weekMenu?.jueves?.cena?.hidrato || ''} onChange={(e) => handleMenuChange('jueves', 'cena', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la cena del jueves" value={menu?.weekMenu?.jueves?.cena?.proteina || ''} onChange={(e) => handleMenuChange('jueves', 'cena', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la cena del jueves" value={menu?.weekMenu?.jueves?.cena?.verdura || ''} onChange={(e) => handleMenuChange('jueves', 'cena', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Viernes</th>
                    <th scope="row">Comida</th>
                    <td><input type="text" aria-label="Hidrato para la comida del viernes" value={menu?.weekMenu?.viernes?.comida?.hidrato || ''} onChange={(e) => handleMenuChange('viernes', 'comida', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la comida del viernes" value={menu?.weekMenu?.viernes?.comida?.proteina || ''} onChange={(e) => handleMenuChange('viernes', 'comida', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la comida del viernes" value={menu?.weekMenu?.viernes?.comida?.verdura || ''} onChange={(e) => handleMenuChange('viernes', 'comida', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del viernes" value={menu?.weekMenu?.viernes?.cena?.hidrato || ''} onChange={(e) => handleMenuChange('viernes', 'cena', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la cena del viernes" value={menu?.weekMenu?.viernes?.cena?.proteina || ''} onChange={(e) => handleMenuChange('viernes', 'cena', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la cena del viernes" value={menu?.weekMenu?.viernes?.cena?.verdura || ''} onChange={(e) => handleMenuChange('viernes', 'cena', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Sábado</th>
                    <th scope="row">Comida</th>
                    <td><input type="text" aria-label="Hidrato para la comida del sábado" value={menu?.weekMenu?.sabado?.comida?.hidrato || ''} onChange={(e) => handleMenuChange('sabado', 'comida', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la comida del sábado" value={menu?.weekMenu?.sabado?.comida?.proteina || ''} onChange={(e) => handleMenuChange('sabado', 'comida', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la comida del sábado" value={menu?.weekMenu?.sabado?.comida?.verdura || ''} onChange={(e) => handleMenuChange('sabado', 'comida', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del sábado" value={menu?.weekMenu?.sabado?.cena?.hidrato || ''} onChange={(e) => handleMenuChange('sabado', 'cena', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la cena del sábado" value={menu?.weekMenu?.sabado?.cena?.proteina || ''} onChange={(e) => handleMenuChange('sabado', 'cena', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la cena del sábado" value={menu?.weekMenu?.sabado?.cena?.verdura || ''} onChange={(e) => handleMenuChange('sabado', 'cena', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Domingo</th>
                    <th scope="row">Comida</th>
                    <td><input type="text" aria-label="Hidrato para la comida del domingo" value={menu?.weekMenu?.domingo?.comida?.hidrato || ''} onChange={(e) => handleMenuChange('domingo', 'comida', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la comida del domingo" value={menu?.weekMenu?.domingo?.comida?.proteina || ''} onChange={(e) => handleMenuChange('domingo', 'comida', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la comida del domingo" value={menu?.weekMenu?.domingo?.comida?.verdura || ''} onChange={(e) => handleMenuChange('domingo', 'comida', 'verdura', e.target.value)} /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del domingo" value={menu?.weekMenu?.domingo?.cena?.hidrato || ''} onChange={(e) => handleMenuChange('domingo', 'cena', 'hidrato', e.target.value)} /></td>
                    <td><input type="text" aria-label="Proteína para la cena del domingo" value={menu?.weekMenu?.domingo?.cena?.proteina || ''} onChange={(e) => handleMenuChange('domingo', 'cena', 'proteina', e.target.value)} /></td>
                    <td><input type="text" aria-label="Verdura para la cena del domingo" value={menu?.weekMenu?.domingo?.cena?.verdura || ''} onChange={(e) => handleMenuChange('domingo', 'cena', 'verdura', e.target.value)} /></td>
                </tr>
            </tbody>
        </table>
    </div>);
}