import { Button } from "./components/ui/button"

function App() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-8 p-4">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold tracking-tight text-foreground">CodeDefense</h1>
        <p className="text-xl text-secondary-text">Can you defend your code like a Senior Software Engineer?</p>
      </div>

      <div className="max-w-md w-full bg-card p-8 rounded-2xl shadow-lg border border-border space-y-6 text-center">
        <h2 className="text-2xl font-semibold text-foreground">Ready to defend your code?</h2>
        <Button size="lg" className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity">
          Login with GitHub
        </Button>
      </div>
    </div>
  )
}

export default App
