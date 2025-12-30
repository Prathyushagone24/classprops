import { Component } from "react";

export default class FoodCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props);
        console.log(Object.keys);
        return<>
        
        <div id="foodCards">
        <h1>{this.props.title}</h1>
        <img src={this.props.src} alt={this.props.title} id="img" />
        <p id="para" >{this.props.description}</p>
        <h3 >{this.props.category}</h3>
        <p><b>Rating:</b> {this.props.rating} 🌟</p>
        <p><b>IsVeg:</b> {this.props.isVeg?"Veg":"Non-Veg"}</p>
        </div>
        </>
    }
}