import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/contexts/auth-context'

export function ProfilePage() {
  const { user } = useAuth()

  return (
    <div className="mx-auto max-w-2xl space-y-6 animate-fade-in p-4">
      <div>
        <h1 className="text-h1 font-bold text-foreground">Profile</h1>
        <p className="mt-1 text-muted-foreground">Personal and account settings</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile card</CardTitle>
          <CardDescription>Name, email, avatar</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" defaultValue={user?.name ?? ''} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue={user?.email ?? ''} />
          </div>
          <Button>Save</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>Password, 2FA, sessions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="secondary" asChild>
            <Link to="/forgot-password">Change password</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
