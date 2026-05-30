import { Header } from "./Header"
import { Intro } from "./Intro"
import { ScoreCardClassState } from "./ScoreCardClassState"
import { ScoreCardFunctionState } from "./ScoreCardFunctionState"


function App() {


  return (
    <>
      <h1>App Component</h1>
      <Intro 
        title = "Good Morning"
        description = "this is 1st intro"
        buttonText = "Click now"
      />
      <Intro 
        title = "Good Atfernoon"
        description = "this is 2st intro"
        buttonText = "Click after"
      />

      <Header
         title = "Header Good evening"
        description = "this is 3st intro"
        buttonText = "Click after"
      />

      <ScoreCardClassState/>

      <ScoreCardFunctionState/>
    </>
  )
}

export default App
