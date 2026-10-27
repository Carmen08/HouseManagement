import { useContext } from "react";
import { ModeContext } from "../contexts/ModeContext";

export default function MenuButton({ title, children, handleClick, svgClass, showTitle = false }){
    const modeClass = useContext(ModeContext);
    return (
        <article className="menuBtn-article" onClick={handleClick} >
            <svg className={`btn ${svgClass} ${modeClass}`} xmlns="http://www.w3.org/2000/svg" width="32px" height="32px" viewBox="0 0 24 24">
                <title>{title}</title>
                {children}
            </svg>
            {showTitle && <label>{title}</label>}
        </article>
    );
}