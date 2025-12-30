import { Component } from "react";

export default class DefaultProps extends Component{
      constructor(props){
        super(props)
      }
      static defaultProps={
        email:"reena@123gmail.com",
        gender:"F"
      }
      render(){
        console.log(this.props); //{mobileNo:990865432,gender:F}
        return<>
           <h1>Email: {this.props.email}</h1>
           <h3>Gender: {this.props.gender}</h3>
        </>
      }
}