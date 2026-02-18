import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Users, LayoutTemplate, CreditCard, Shield } from 'lucide-react'

export function AdminPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-h1 font-bold text-foreground">Admin</h1>
        <p className="mt-1 text-muted-foreground">Firm-level controls and governance</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-card-hover">
          <CardHeader className="flex flex-row items-center gap-2">
            <Users className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-base">Users</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Invite and manage users, roles</p>
            <Button variant="secondary" size="sm" className="mt-2">Manage</Button>
          </CardContent>
        </Card>
        <Card className="hover:shadow-card-hover">
          <CardHeader className="flex flex-row items-center gap-2">
            <LayoutTemplate className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-base">Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Firm templates and workflows</p>
            <Button variant="secondary" size="sm" className="mt-2">Manage</Button>
          </CardContent>
        </Card>
        <Card className="hover:shadow-card-hover">
          <CardHeader className="flex flex-row items-center gap-2">
            <CreditCard className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-base">Billing</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Plan and payment</p>
            <Button variant="secondary" size="sm" className="mt-2">Manage</Button>
          </CardContent>
        </Card>
        <Card className="hover:shadow-card-hover">
          <CardHeader className="flex flex-row items-center gap-2">
            <Shield className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-base">Security</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">SSO, audit logs</p>
            <Button variant="secondary" size="sm" className="mt-2">Manage</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User management</CardTitle>
          <CardDescription>Invite users and assign roles</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Input placeholder="Email address" className="max-w-sm" />
            <Button>Invite</Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">User table and bulk actions would appear here.</p>
        </CardContent>
      </Card>
    </div>
  )
}
