import { Component } from "react";
import HotelCards from "./components/cards/HotelCards";
import FoodCards from "./components/cards/FoodCards";
import MovieCards from "./components/cards/MovieCards";
import ProductCards from "./components/cards/ProductCards";
import { hotelCards,foodCards,movieCards,productCards} from "./Data";

export default class Cards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        return <>
            {/* <div id ="cards">
                <img src={this.props.imgSrc} alt={this.props.imgAlt} style={{width:"200px"}} id="image"/>
                <h1>{this.props.title}</h1>
                <p>{this.props.description}</p>
            </div> */}
           
           <h1 id="heading">HotelCards</h1>
            <div id="container">
                {hotelCards.map(res=>{
                return <HotelCards title={res.title} src={res.imgSrc} description={res.description} loc={res.location} price={res.pricePerNight} rating={res.rating} amenities={res.amenities}/>
            })}
            </div>

             <h1 id="heading">FoodCards</h1>
            <div id="container">
                {foodCards.map(foodCard=>{
                    return <FoodCards src={foodCard.imgSrc} title={foodCard.title} description={foodCard.description} category={foodCard.category} price={foodCard.price} rating={foodCard.rating} isVeg={foodCard.isVeg} />
                })}
            </div>

             <h1 id="heading">MovieCards</h1>
            <div id="container">
                {movieCards.map(movieCard=>{
                    return <MovieCards src={movieCard.imgSrc} title={movieCard.title} description={movieCard.description} genre={movieCard.genre} release={movieCard.releaseYear} rating={movieCard.rating} duration={movieCard.duration} />
                })}
            </div>

             <h1 id="heading">ProductCards</h1>
            <div id="container">
                {productCards.map(productCard=>{
                     return <ProductCards src={productCard.imgSrc} title={productCard.title} description={productCard.description} brand={productCard.brand} price={productCard.price} rating={productCard.rating} inStock={productCard.inStock?"Available":"Out of Stock"} />
                })}
            </div>
        </>
    }
}