export function Intro(props){
    console.log(props);
    return(
        <>
            <h1>{props.title}</h1>
            <p>{props.description}</p>
            <button>{props.buttonText}</button>
        </>
    )
}