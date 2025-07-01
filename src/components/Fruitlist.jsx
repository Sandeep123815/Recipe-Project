export default function Fruits(){
    const fruits = ['Apple', 'Banana', 'Pineapple', 'Kiwi', 'Gouva']
    return (
        <ul>
            {fruits.map(fruit=>
                (fruit.length > 5 ? <li>{fruit}</li> : '')
                
            )}
        </ul>
    )
}