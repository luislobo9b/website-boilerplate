import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import Hero from "./Hero.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { TooltipProvider } from "./components/ui/tooltip.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <TooltipProvider>
        <TooltipProvider>
          <Hero />
        </TooltipProvider>
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>
)
