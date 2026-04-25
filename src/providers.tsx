import { ThemeProvider } from "@/components/theme-provider.tsx"
import { TooltipProvider } from "./components/ui/tooltip.tsx"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <TooltipProvider>{children}</TooltipProvider>
      </TooltipProvider>
    </ThemeProvider>
  )
}