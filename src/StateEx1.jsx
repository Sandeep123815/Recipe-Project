import{useState} from"react"
function StateEx1(){
    const [num, setNum] = useState(10)
    const handleClick = () => {
        alert('Hello...')
    }
    const handleAdd = () => {
        setNum(num + 1)
        
    }
    const handleSubtract = () => {
        setNum(num - 1)
        
    }
    return (
        <>
        <h2>Count:{num}</h2>
        <button type="button" onClick={handleClick}>Click Me</button>
        <button type="button" onClick={handleAdd}>Add</button>
        <button type="button" onClick={handleSubtract}>Subtract</button>
        </>
    )
}

export default StateEx1;