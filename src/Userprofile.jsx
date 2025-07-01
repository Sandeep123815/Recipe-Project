function Userprofile(props) {
    return (
        <div> <h2> Name : {props.Username}</h2>
        <p> Email-Id : {props.Email}</p>
        <p> Age : {props.Age}</p>
        </div>
        
    );
}

export default Userprofile;