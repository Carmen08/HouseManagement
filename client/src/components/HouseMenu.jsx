import MenuButton from './MenuButton';

export default function HouseMenu({ setScreen }){
    
    function handleMenuClick(goToPage){
        console.log('HouseMenu handleMenuClick:', goToPage);
        switch(goToPage){
            case 'todo':
                setScreen('todo');
                break;
            case 'menu':
                setScreen('menu');
                break;
            case 'expenses':
                setScreen('expenses');
                break;
            case 'calendar':
                setScreen('calendar');
                break;
            default:
                throw 'Error';
        }
    }
    
    return (
        <div className='page-container'>
            <MenuButton title='Todo list' showTitle={true} handleClick={() => handleMenuClick('todo')}>
                <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                    <path d="M13 5h8m-8 7h8m-8 7h8M3 17l2 2l4-4"/>
                    <rect width="6" height="6" x="3" y="4" rx="1"/>
                </g>
            </MenuButton>
            <MenuButton title='Weekly menu' showTitle={true} handleClick={() => handleMenuClick('menu')}>
                <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2 12h20m-2 0v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8m0-4l16-4M8.86 6.78l-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"/>
            </MenuButton>
            <MenuButton title='Control expenses' showTitle={true} handleClick={() => handleMenuClick('expenses')}>
                <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                    <path d="M13.744 17.736a6 6 0 1 1-7.48-7.48M15 6h1v4"/>
                    <path d="m6.134 14.768l.866-.5l2 3.464"/>
                    <circle cx="16" cy="8" r="6"/>
                </g>
            </MenuButton>
            <MenuButton title='Calendar' showTitle={true} handleClick={() => handleMenuClick('calendar')}>
                <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                    <path d="M8 2v3m8-3v3"/>
                    <rect width="18" height="18" x="3" y="3" rx="2"/>
                    <path d="M3 9h18M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/>
                </g>
            </MenuButton>
        </div>
    );
}