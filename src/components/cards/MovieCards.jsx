import { Component } from "react";

export default class MovieCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props);
        console.log(Object.keys);
        return<>
        <div id="movieCards">
            <h1>{this.props.title}</h1>
        <img src={this.props.src} alt={this.props.title} id="img"/>
        <p id="para">{this.props.description}</p>
        <h3>Genre</h3>
        <ul>
            {this.props.genre.map(res=>(<li>📌{res}</li>))}
        </ul>
        <p><b>Release Year:</b>{this.props.release}</p>
        <p><b>Rating:</b> {this.props.rating} 🌟</p>
        <p><b>Duration:</b> {this.props.duration} </p>
        </div>
        </>
    }
}