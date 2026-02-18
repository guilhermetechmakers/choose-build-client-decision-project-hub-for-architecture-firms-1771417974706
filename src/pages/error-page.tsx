import { Link } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ErrorPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <AlertCircle className="h-16 w-16 text-danger" aria-hidden />
      <h1 className="mt-6 text-2xl font-bold text-foreground">Something went wrong</h1>
      <p className="mt-2 text-center text-muted-foreground">
        We’re sorry. Please try again or contact support.
      </p>
      <Button className="mt-8" asChild>
        <Link to="/">Go home</Link>
      </Button>
      <Button variant="secondary" className="mt-4" onClick={() => window.location.reload()}>
        Retry
      </Button>
    </div>
  )
}
