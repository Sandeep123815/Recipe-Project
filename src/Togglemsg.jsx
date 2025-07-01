import{useState} from "react";
function Togglemsg() {
    const[isvisible, setvisible] = useState(true);
    const handleToggle = () => {
        setvisible(!isvisible)
    } 
    return(
        <>
        {isvisible ? <h1>HELLO REACT</h1>: ''}
        <button type="button" onClick = {handleToggle}>Toggle Message</button>
        </>
    )
}

export default Togglemsg;