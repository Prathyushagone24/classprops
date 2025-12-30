import { Component } from "react";
export default class Child extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props);
        return <>
        <h1>Iam {this.props.ename} and my age is {this.props.age} I Passed in exam {this.props.isPassed} and I have skills {this.props.skills[0]} Iam from {this.props.address.street} {this.props.data()}</h1>
        </>
    }
}