import React from "react";
import './App.css'
class card extends React.Component{
    render(){
        console.log(this.props)  /* this.props is used to access the props passed from the parent component */
        /*this.props.age="nyra"     props are immutable values change cheyalem
        console.log(this.props)     u get error in the console                              */   
        return(
        <div className="card" >
        <h1>Name:{this.props.name}</h1>
        <h1>Age: {this.props.age}</h1>   {/*we can also write js code in jsx by using {} curly braces */}
        <h1>City: {this.props.city}</h1>
        </div>
        )
        
    }
}

export default card