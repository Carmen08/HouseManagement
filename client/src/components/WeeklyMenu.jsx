import Title from './Title';
import './weeklyMenu.css';

export default function WeeklyMenu({setScreen}){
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
                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 6L9 17l-5-5" color="green"/>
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
                    <td><input type="text" aria-label="Hidrato para la comida del lunes" /></td>
                    <td><input type="text" aria-label="Proteína para la comida del lunes" /></td>
                    <td><input type="text" aria-label="Verdura para la comida del lunes" /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del lunes" /></td>
                    <td><input type="text" aria-label="Proteína para la cena del lunes" /></td>
                    <td><input type="text" aria-label="Verdura para la cena del lunes" /></td>
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Martes</th>
                    <th scope="row">Comida</th>
                    <td><input type="text" aria-label="Hidrato para la comida del martes" /></td>
                    <td><input type="text" aria-label="Proteína para la comida del martes" /></td>
                    <td><input type="text" aria-label="Verdura para la comida del martes" /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del martes" /></td>
                    <td><input type="text" aria-label="Proteína para la cena del martes" /></td>
                    <td><input type="text" aria-label="Verdura para la cena del martes" /></td>
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Miércoles</th>
                    <th scope="row">Comida</th>
                    <td><input type="text" aria-label="Hidrato para la comida del miércoles" /></td>
                    <td><input type="text" aria-label="Proteína para la comida del miércoles" /></td>
                    <td><input type="text" aria-label="Verdura para la comida del miércoles" /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del miércoles" /></td>
                    <td><input type="text" aria-label="Proteína para la cena del miércoles" /></td>
                    <td><input type="text" aria-label="Verdura para la cena del miércoles" /></td>
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Jueves</th>
                    <th scope="row">Comida</th>
                    <td><input type="text" aria-label="Hidrato para la comida del jueves" /></td>
                    <td><input type="text" aria-label="Proteína para la comida del jueves" /></td>
                    <td><input type="text" aria-label="Verdura para la comida del jueves" /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del jueves" /></td>
                    <td><input type="text" aria-label="Proteína para la cena del jueves" /></td>
                    <td><input type="text" aria-label="Verdura para la cena del jueves" /></td>
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Viernes</th>
                    <th scope="row">Comida</th>
                    <td><input type="text" aria-label="Hidrato para la comida del viernes" /></td>
                    <td><input type="text" aria-label="Proteína para la comida del viernes" /></td>
                    <td><input type="text" aria-label="Verdura para la comida del viernes" /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del viernes" /></td>
                    <td><input type="text" aria-label="Proteína para la cena del viernes" /></td>
                    <td><input type="text" aria-label="Verdura para la cena del viernes" /></td>
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Sábado</th>
                    <th scope="row">Comida</th>
                    <td><input type="text" aria-label="Hidrato para la comida del sábado" /></td>
                    <td><input type="text" aria-label="Proteína para la comida del sábado" /></td>
                    <td><input type="text" aria-label="Verdura para la comida del sábado" /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del sábado" /></td>
                    <td><input type="text" aria-label="Proteína para la cena del sábado" /></td>
                    <td><input type="text" aria-label="Verdura para la cena del sábado" /></td>
                </tr>
                <tr>
                    <th scope="rowgroup" rowSpan="2">Domingo</th>
                    <th scope="row">Comida</th>
                    <td><input type="text" aria-label="Hidrato para la comida del domingo" /></td>
                    <td><input type="text" aria-label="Proteína para la comida del domingo" /></td>
                    <td><input type="text" aria-label="Verdura para la comida del domingo" /></td>
                </tr>
                <tr>
                    <th scope="row">Cena</th>
                    <td><input type="text" aria-label="Hidrato para la cena del domingo" /></td>
                    <td><input type="text" aria-label="Proteína para la cena del domingo" /></td>
                    <td><input type="text" aria-label="Verdura para la cena del domingo" /></td>
                </tr>
            </tbody>
        </table>
    </div>);
}