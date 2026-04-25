import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import { Hero } from "./components/Hero.tsx"
import { AboutMe } from "./components/AboutMe.tsx"
import { Portfolio } from "./components/Portfolio.tsx"
import { ContactMe } from "./components/ContactMe.tsx"
import { Providers } from "./providers.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Providers>
      <Hero />
      <AboutMe />
      <Portfolio />
      <ContactMe />
    </Providers>
  </StrictMode>
)
