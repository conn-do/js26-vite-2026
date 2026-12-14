import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.tsx"
import { BrowserRouter, Routes, Route } from "react-router"
import { Top, About, Mode } from "./pages"
import { Mode as Layout } from "./layouts/Mode"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Top />} />
        <Route path="/about" element={<About />} />
        <Route path="/cat" element={<div>私は猫よ</div>} />
        <Route path="/mode" element={<Layout />}>
          <Route path=":school" element={<Mode />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
