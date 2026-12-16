import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource/urbanist/300.css"
import "@fontsource/urbanist/400.css"
import App from "./App"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
