import { useState } from "react"

export function ScoreCardFunctionState(){
    const [score, setScore]=useState(0);
    const incrementScore = () => {
        setScore(score + 4);
    }
    const decrementScore = () => {
        setScore(score - 4);
    }
    return(
        <>
            <h1>Score Card with Function State</h1>
            <h1>{score}</h1>
            <button onClick={incrementScore}>+</button>
            <button onClick={decrementScore}>-</button>

        </>
    )
}