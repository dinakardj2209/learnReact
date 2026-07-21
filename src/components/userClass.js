//Using class based components

import React from "react";
import { Component } from "react";

class User extends React.Component {
    constructor(props){
        
    super(props);

    this.state= {
        count : 0
    }
    // console.log(props);

    this.state = {
        userInfo : {
            name : "default",
            location : "location",
        }
    }

}

    async componentDidMount() {
        const data = await fetch("https://api.github.com/users/dinakardj2209");
        const json = await data.json();

        this.setState({
            userInfo:json,
        })
        this.timer = setInterval(()=>{
            // console.log("namaste");
        },1000);
    }
    componentDidUpdate(prevProps, prevState) {
        if(this.state.count !== prevState){
            // code
        }
    }
    componentWillUnmount() {
        clearInterval(this.timer)
    }


    render(){
        const {name, location} = this.props;
        return (
        <div>
            <h1>Contact Me On..</h1>
            <h2>Name : {name}</h2>
            <h3>Location : {location}</h3>
            <h4>Count : {this.state.count}</h4>
            <button onClick={()=>{
                this.setState({
                    count : this.state.count+1,
                })
            }}>Increase</button>
            <button onClick={()=>{
                this.setState({
                    count : this.state.count-1,
                })
            }}>Decrease</button>

            {/* <h2>Name : {this.props.name}</h2>
            <h3>Location : {this.props.location}</h3> */}
        </div>
    )}
}

export default User;