import { useState } from "react";
import MenuButton from "./MenuButton";

export default function MainPage(){
    const [homes, setHomes] = useState([]);

    console.log('homes', homes)

    function handleAddHome(e){
        setHomes([
            ...homes,
            {id: homes.length+1, houseName: `house ${homes.length+1}`}
        ])
    }

    return (
        <>
            <MenuButton svgClass='newHome' title='New home' handleClick={handleAddHome} showTitle={true} >
                <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                    <path d="M12.35 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v2.35"/>
                    <path d="M14.8 12.4a1 1 0 0 0-.8-.4h-4a1 1 0 0 0-1 1v8m6-3h6m-3-3v6"/>
                </g>
            </MenuButton>
            {homes.map(h => {
                return (
                <MenuButton key={h.id} title={h.houseName} svgClass='newHome' showTitle={true}>
                    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
                        <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    </g>
                </MenuButton>);
            })}
        </>
    );
}