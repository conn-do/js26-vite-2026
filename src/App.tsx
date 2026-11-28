import { useState } from "react"
import "./App.css"
import { SampleButton } from "./components/SampleButton"
import { Kadai3 } from "./components/Kadai3"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>JS26 Vite</h1>
      <button onClick={() => setCount(count + 1)}>Count up</button>
      <p>Count: {count}</p>
      <div>
        今日はいい天気です
        <SampleButton text="Hoge" />
        <Kadai3 />
      </div>
    </>
  )
}

export default App
