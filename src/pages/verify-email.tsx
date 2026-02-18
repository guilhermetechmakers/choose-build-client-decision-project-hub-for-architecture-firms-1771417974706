import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function VerifyEmailPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Verify your email</CardTitle>
          <CardDescription>
            We’ve sent a verification link to your email. Click the link to confirm your address.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button asChild className="w-full">
            <Link to="/login">Back to log in</Link>
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Didn’t receive the email?{' '}
            <button type="button" className="font-medium text-primary hover:underline">
              Resend
            </button>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
