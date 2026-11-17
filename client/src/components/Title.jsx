import './title.css';

export default function Title({text, children}){
    return (
        <section className="title">
            <h1>{text}</h1>
            {children}
        </section>
    );
}

