import { Component } from "react";

export class ScoreCardClassState extends Component{
    constructor(){
        super();
        this.state ={
            
            score : 0
        }
    }
    incrementScore = () => {
        this.setState({score: this.state.score + 4});
    }
    decrementScore = () => {
        this.setState({score: this.state.score - 4});
    }
    render(){
        return(
            <>
                <h1>Using Class State</h1>
                <h1>{this.state.score}</h1>
                <button onClick={this.incrementScore}>+</button>
                <button onClick={this.decrementScore}>-</button>
            </>
           
        )
    }
}