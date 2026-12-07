import { useState } from "react"
import "./App.css"
import { SampleButton } from "./components/SampleButton"
import { SampleForm } from "./components/SampleForm"

function App() {
  const [count, setCount] = useState(0)

  // JSX: js のコードの中にHTMLみたいなのを書ける
  return (
    <>
      <h1>JS26 Vite</h1>
      <button onClick={() => setCount(count + 1)}>Count up</button>
      <p>Count: {count}</p>
      <h2 className={count > 10 ? "red" : ""}>React 楽しいな</h2>
      <SampleButton text="サンプルボタン" />
      <SampleForm />
    </>
  )
}

export default App
