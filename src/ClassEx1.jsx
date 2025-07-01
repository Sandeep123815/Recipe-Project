import React from "react";

class ClassEx1 extends React.Component {
    constructor() {
        super();
        this.state = {
            name: "Sandeep",
            count: 10
        }
    }
    handleChange = () =>{
        this.setState({name:"Kalyan"})
    }
    handleAdd = ()=>{
        this.setState((pr))
    }

    render() {
        const {name, age, city} = this.props; 
        console.log(this.state.name);
              
        return(
          <>
            <h1>Hello this is Sandeep - {name} - {age} - {city}</h1>
            <p>{this.state.name}</p>
            <button onClick={this.handleChange}>Change Name</button>
          </>
        )
    }
}


export default ClassEx1;