import { Component } from "react";

export default class ProductCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props);
        console.log(Object.keys);
        return <>
        <div id="productCards">
            <h1>{this.props.title}</h1>
        <img src={this.props.src} alt={this.props.title} id="img"/>
        <p id="para">{this.props.description}</p>
        <p><b>Brand:</b> {this.props.brand} </p>
        <p><b>Price:</b> {this.props.price} </p>
        <p><b>Rating:</b> {this.props.rating} 🌟</p>
         <p><b>InStock:</b> {this.props.inStock} </p>
        </div>
        </>
    }
}