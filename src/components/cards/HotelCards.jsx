import { Component } from "react";

export default class HotelCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
                console.log(this.props.amenities);
        return<>
        <div id="hotelCards">
            <h1>{this.props.title}</h1>
            <img src={this.props.src} alt={this.props.title} id="img" />
            <p id="para">{this.props.description}</p>
            <span id="loc">📍{this.props.loc}</span>
            <strong>₹ {this.props.price}</strong>
            <p><b>Rating:</b> {this.props.rating} 🌟<span></span></p>
            <strong>Amenities</strong>
            <ol>
                {this.props.amenities.map(res=>(<li>📌{res}</li>))}
            </ol>
        </div>

        
        </>
    }
}